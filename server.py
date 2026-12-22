from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import json, sqlite3, re, os
from urllib.parse import urlparse

BASE = Path(__file__).resolve().parent
PUBLIC = BASE / "public"
DB_DIR = Path(os.environ.get("RAILWAY_VOLUME_MOUNT_PATH", str(BASE)))
DB_DIR.mkdir(parents=True, exist_ok=True)
DB = Path(os.environ.get("DATABASE_PATH", str(DB_DIR / "registrations.db")))

def db():
    con = sqlite3.connect(DB)
    con.execute("""CREATE TABLE IF NOT EXISTS registrations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL,
        college TEXT NOT NULL, year TEXT NOT NULL, department TEXT NOT NULL,
        event_id TEXT NOT NULL, team_name TEXT, members TEXT NOT NULL,
        team_size INTEGER NOT NULL DEFAULT 1,
        team_leader TEXT NOT NULL DEFAULT '',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(email, event_id)
    )""")
    # Add these fields to an older local database created by the previous website version.
    columns = {row[1] for row in con.execute("PRAGMA table_info(registrations)")}
    if "team_size" not in columns:
        con.execute("ALTER TABLE registrations ADD COLUMN team_size INTEGER NOT NULL DEFAULT 1")
    if "team_leader" not in columns:
        con.execute("ALTER TABLE registrations ADD COLUMN team_leader TEXT NOT NULL DEFAULT ''")
    return con

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC), **kwargs)

    def send_json(self, status, payload):
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        # Registration records contain personal information and are never exposed publicly.
        if urlparse(self.path).path == "/api/registrations":
            return self.send_json(404, {"error": "Not found"})
        return super().do_GET()

    def do_POST(self):
        if urlparse(self.path).path != "/api/register":
            return self.send_json(404, {"error":"Endpoint not found"})
        try:
            data = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))))
            required = ["full_name","email","phone","college","year","department","event_id"]
            if any(not str(data.get(k,"")).strip() for k in required):
                return self.send_json(400, {"error":"Please fill in all required fields."})
            if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", data["email"]):
                return self.send_json(400, {"error":"Enter a valid email address."})
            event_id = data["event_id"]
            technical = {"code-clash","debugging-battle","paper-presentation","project-presentation"}
            nontechnical = {"treasure-hunt","connections","dumb-charades"}
            if event_id not in technical | nontechnical:
                return self.send_json(400, {"error":"Please select a valid event."})
            allowed_sizes = {
                "code-clash": (1, 1), "debugging-battle": (1, 1),
                "paper-presentation": (1, 2), "project-presentation": (1, 3),
                "treasure-hunt": (2, 4), "connections": (2, 2),
                "dumb-charades": (2, 4)
            }
            try:
                team_size = int(data.get("team_size", 0))
            except (TypeError, ValueError):
                return self.send_json(400, {"error":"Select a valid team size."})
            min_size, max_size = allowed_sizes[event_id]
            if not min_size <= team_size <= max_size:
                return self.send_json(400, {"error":f"This event allows {min_size} to {max_size} team member(s)."})
            members = data.get("members", [])
            if not isinstance(members, list) or len(members) != team_size:
                return self.send_json(400, {"error":"Please provide the details of every team member."})
            for index, member in enumerate(members, start=1):
                if not isinstance(member, dict) or any(not str(member.get(k, "")).strip() for k in ("name","email","phone")):
                    return self.send_json(400, {"error":f"Please complete the name, email and phone number for member {index}."})
                if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", member["email"]):
                    return self.send_json(400, {"error":f"Enter a valid email address for member {index}."})
            team_leader = str(data.get("team_leader", "")).strip()
            if team_size > 2:
                if not team_leader.isdigit() or not 1 <= int(team_leader) <= team_size:
                    return self.send_json(400, {"error":"Please select a team leader. A team leader is compulsory for teams with more than 2 members."})
            else:
                team_leader = ""
            con = db()
            if event_id in nontechnical:
                prior = con.execute("SELECT 1 FROM registrations WHERE lower(email)=lower(?) AND event_id IN (?,?,?,?)",
                    (data["email"],"code-clash","debugging-battle","paper-presentation","project-presentation")).fetchone()
                if not prior:
                    con.close()
                    return self.send_json(403, {"error":"You must register for at least one technical event before registering for a non-technical event."})
            con.execute("""INSERT INTO registrations
                (full_name,email,phone,college,year,department,event_id,team_name,members,team_size,team_leader)
                VALUES (?,?,?,?,?,?,?,?,?,?,?)""",
                (data["full_name"].strip(),data["email"].strip(),data["phone"].strip(),
                 data["college"].strip(),data["year"].strip(),data["department"].strip(),
                 event_id,data.get("team_name","").strip(),json.dumps(members),
                 team_size,team_leader))
            con.commit(); con.close()
            return self.send_json(201, {"message":"Registration submitted successfully!","event_id":event_id})
        except sqlite3.IntegrityError:
            return self.send_json(409, {"error":"This email is already registered for this event."})
        except Exception:
            return self.send_json(400, {"error":"Unable to process registration. Please check your details and try again."})

if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    print(f"NEXOVATE'27 server is listening on port {port}")
    ThreadingHTTPServer(("0.0.0.0", port), Handler).serve_forever()
