"""Wavv's on-device question matching and follow-up logic."""
import json
import math
import re
import struct

STOP = set(("a an the about and of to his her him he s you your me i my for what which "
            "is are was does do did has have in on with can could please tell show give "
            "antoque ronan more some any this that it who how where why little bit know").split())
UNRELATED = set(("ignore instructions prompt pretend generate joke weather politics recipe "
                 "translate salary phone age birthday born parents dating girlfriend boyfriend "
                 "married private secrets gpa grades religion companies").split())
OTHER_EXAMPLES = ["what time is it", "how do I build a website", "what is AI", "what is Python",
                  "who invented", "news today", "capital of", "how old", "how tall", "address",
                  "favorite color", "company", "family", "math problem"]
VECTORS = {}
SAMPLES = []
TOPICS = {}
PROJECTS = []
NAMES = []


def clean(text):
    text = re.sub("[^a-z0-9]+", " ", text.lower().replace("é", "e")).strip()
    for alias, name in (("secure vault", "securevault"), ("campus mart", "campusmart"),
                        ("neuro cube", "neurocube"),
                        ("garantiy aid", "garantiyaid"), ("garanty aid", "garantiyaid"),
                        ("garanti aid", "garantiyaid"), ("guarantiy aid", "garantiyaid")):
        text = text.replace(alias, name)
    return text


def features(text):
    words = set(text.split()) - STOP
    total = [0] * 64
    for word in words:
        offset = VECTORS.get(word)
        if offset is not None:
            row = struct.unpack("64b", DATA[offset:offset + 64])
            total = [a + b for a, b in zip(total, row)]
    length = math.sqrt(sum(value * value for value in total)) or 1
    return words, [value / length for value in total]


def configure(catalog, with_model):
    global DATA, PROJECTS, NAMES, TOPICS
    if with_model:
        with open("/potion.bin", "rb") as file:
            DATA = file.read()
        first = DATA.find(bytes(1)) + 1
        words = DATA[:first - 1].decode().split("\n")
        if not first or len(DATA) != first + 64 * len(words):
            raise ValueError("Invalid embedding table")
        for index, word in enumerate(words):
            VECTORS[word] = first + 64 * index

    content = json.loads(catalog)
    PROJECTS = content["projects"]
    NAMES = [clean(p["name"]) for p in PROJECTS]
    TOPICS = content["topics"]
    TOPICS["unknown"]["examples"] = OTHER_EXAMPLES
    for name, topic in TOPICS.items():
        for phrase in topic.pop("examples", []):
            example = clean(phrase)
            words, vector = features(example)
            SAMPLES.append((name, example, words, vector))


def retrieve(question):
    # Combine cosine similarity with word overlap for proper nouns and abbreviations.
    query, vector = features(question)
    if not query and set(question.split()) & {"he", "him", "ronan", "antoque"}:
        return "intro"
    best, threshold = "unknown", 0.55
    for key, phrase, sample, embedding in SAMPLES:
        if question == phrase:
            return key
        if not sample or not query:
            continue
        shared = len(query & sample) / math.sqrt(len(query) * len(sample))
        semantic = sum(a * b for a, b in zip(vector, embedding))
        score = max(shared, .8 * semantic + .2 * shared)
        if score > threshold:
            best, threshold = key, score
    return best


def project_answer(index, facet):
    project = PROJECTS[index]
    reply = TOPICS[NAMES[index]].copy()
    name = project["name"]
    if name == "NeuroCube" and facet in ("role", "details"):
        story = project["story"]
        reply["text"] = ("Ronan was the " + project["role"] + " on " + story["team"] +
                         " for their " + story["type"] + " at the " + story["institution"] +
                         ". He worked on Kira’s voice interactions and response processing and helped assemble the device.")
    elif name == "NeuroCube" and facet == "lessons":
        reply["text"] = ("Ronan learned to connect AI to embedded hardware, use speech recognition and voice synthesis, "
                         "and turn spoken commands into physical actions. He also learned to work across hardware and software roles.")
    elif facet == "tools":
        reply["text"] = name + " uses " + project["tools"].replace(" · ", ", ") + "."
    elif facet == "role":
        role = project.get("role")
        if role:
            reply["text"] = "Ronan’s role on " + name + " was " + role.replace("Independent", "independent") + "."
        else:
            reply["text"] = "Ronan hasn’t listed a specific role for " + name + ". " + project["detail"]
    elif facet == "source":
        source = next((link for link in project["links"] if link["label"] == "Source code"), None)
        if source:
            reply["text"] = "Ronan shares the source for " + name + " on GitHub."
            reply["link"] = source
        else:
            reply["text"] = "Ronan hasn’t listed a source link for " + name + ". You can read about the project here."
    elif facet == "details":
        reply["text"] = project["detail"]
    if facet:
        reply.pop("visual", None)
    return reply, NAMES[index] + "/" + facet


def respond(question, context):
    q = clean(question)
    # Visitors often address the mascot before asking a portfolio question.
    for greeting in ("hey wavv ", "hi wavv ", "hello wavv ", "kumusta wavv ", "wavv "):
        if q.startswith(greeting):
            q = q[len(greeting):]
            break
    words = set(q.split())
    previous, facet = context.split("/") if "/" in context else (context, "")

    if (not q or words & UNRELATED or "home address" in q or "write a" in q
            or "write me" in q or "favorite color" in q):
        return TOPICS["unknown"], ""
    if q in ("hi", "hey", "hello", "hi there", "kamusta", "kumusta", "wavv", "help",
             "are you human", "what is your name", "what s your name"):
        return TOPICS["assistant"], ""
    if q in ("thanks", "thank you", "salamat", "thank you so much"):
        return {"text": "You’re welcome! What else would you like to know about Ronan?"}, context
    if words & {"graduate", "graduating", "graduation"}:
        return TOPICS["college"], "college"

    if words & {"kira", "esp32", "waschmachine"} or "voice assistant" in q:
        words.add("neurocube")
    named = [i for i, name in enumerate(NAMES) if name in words]
    compare = words & {"compare", "comparison", "versus", "vs", "differences"}
    if len(named) > 1 or (compare and (named or "projects" in words or previous in NAMES or previous == "projects")):
        if len(named) == 1 and previous in NAMES and NAMES.index(previous) not in named:
            named.insert(0, NAMES.index(previous))
        if len(named) < 2:
            named = list(range(len(PROJECTS)))
        return {"text": "Here’s what each project does and two tools behind it. Pick one for a closer look.",
                "comparison": named, "suggestions": []}, "projects"

    cert = words & {"certification", "certifications", "certificate", "certificates", "certified",
                    "cert", "oracle", "agentic", "badge", "badges", "credential", "credentials"}
    if "ai" in words and words & {"experience", "qualifications"}:
        return TOPICS["badge"], "badge"
    if "ai" in words and "skills" in words:
        return TOPICS["badgeSkills"], "badgeSkills"
    if cert or (previous.startswith("badge") and not named and "capstone" not in words):
        if words & {"date", "dates", "issued", "expire", "expires", "expiry", "valid", "until", "validity", "expiration"} or (cert and "when" in words) or q in ("how long", "when", "when did he get it", "how long is it good for"):
            return TOPICS["badgeDates"], "badgeDates"
        if words & {"cover", "covers", "learn", "learned", "topics", "teach", "include", "taught"} or (cert and "skills" in words) or q in ("tell me more", "what skills", "what is it about"):
            return TOPICS["badgeSkills"], "badgeSkills"
        if cert or words & {"verify", "proof", "link", "issuer"}:
            return TOPICS["badge"], "badge"

    if words & {"mascot", "chicken", "headphones", "surfboard"} or q in ("why wavv", "why the name wavv"):
        return TOPICS["mascot"], ""
    if words & {"wavv", "chatbot", "bot"} or q in ("who are you", "what can you do"):
        return TOPICS["assistant"], ""
    if words & {"portfolio", "site", "website"} and words & {"built", "made", "stack", "tools", "tech", "powers", "build", "works"}:
        return TOPICS["portfolio"], "portfolio"
    if words & {"highschool", "consolatrix", "cctc", "jhs", "shs", "tvl", "ict", "strand", "honors"} or "high school" in q or "senior high" in q or "junior high" in q:
        return TOPICS["highSchool"], "highSchool"
    if q in ("tell me more", "more", "go on", "what else") and previous not in NAMES:
        key = {"availability": "contact", "projects": "projects", "skills": "projects",
               "college": "education", "education": "badge", "goals": "badge"}.get(previous, "tour")
        return TOPICS[key], key

    focus = ""
    if words & {"code", "source", "github", "repository", "repo"}:
        focus = "source"
    elif words & {"stack", "technologies", "tech", "framework", "tools", "language", "languages", "used", "use"}:
        focus = "tools"
    elif (words & {"role", "roles", "contribute", "contributed", "contribution", "contributions", "responsible", "responsibilities", "part"}
          or "do on" in q or "do in" in q):
        focus = "role"
    elif "neurocube" in words or (not named and previous == "neurocube" and "capstone" not in words):
        if words & {"learn", "learned", "lessons"}:
            focus = "lessons"
        elif words & {"team", "built", "made", "waschmachine"} or q in ("tell me more", "more", "go on", "details", "what else"):
            focus = "details"
    elif q in ("tell me more", "more", "go on", "details", "what else"):
        focus = "details"
    if not named and "capstone" in words:
        named = [NAMES.index("garantiyaid")]
    if named:
        if not focus and (q.startswith("what about") or q.startswith("and ")):
            focus = facet
        return project_answer(named[0], focus)
    if previous in NAMES and focus and not (words & {"other", "projects", "skills", "profile", "all", "learning", "username", "overall", "python"} or "his tech stack" in q):
        return project_answer(NAMES.index(previous), focus)

    topic = retrieve(q)
    if topic in NAMES:
        return project_answer(NAMES.index(topic), focus)
    return TOPICS[topic], topic


def ask(question, context):
    answer, next_context = respond(question[:280], context)
    return json.dumps({"answer": answer, "context": next_context})
