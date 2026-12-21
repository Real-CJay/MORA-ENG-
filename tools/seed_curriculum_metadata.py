import subprocess

PROJECT_REF = "zjjvtqcuaqyccxdklvbs"
CS_PLACEMENT_ID = "placement_ee1cb216-270f-4f03-9922-6150de45ac91"

# Option 1 + B + X: Semester 1 curriculum metadata (preserves existing unit_key IDs;
# uses sort_order for clean syllabus display order).
UNITS = {
    "sem1_materials": [
        ("unit_materials_1", 1, "Atomic Structure & Bonding", "published", 10),
        ("unit_materials_2", 2, "Crystal Structure", "published", 20),
        ("unit_materials_3", 3, "Mechanical Properties", "published", 30),
        ("unit_materials_6", 6, "Electrical Properties", "published", 40),
        ("unit_materials_7", 7, "Nanotechnology", "published", 50),
        ("unit_materials_8", 8, "Functional Properties", "published", 60),
        ("unit_materials_4", 4, "Degradation & Corrosion", "published", 70),
        ("unit_materials_5", 5, "Material Selection", "published", 80),
    ],
    "sem1_fluid": [
        ("unit_fluid_1", 1, "Fluid Properties", "published", 10),
        ("unit_fluid_2", 2, "Hydrostatics & Manometry", "published", 20),
        ("unit_fluid_3", 3, "Hydrostatic Thrust", "published", 30),
        ("unit_fluid_4", 4, "Buoyancy & Stability", "published", 40),
        ("unit_fluid_5", 5, "Relative Equilibrium & Vortices", "published", 50),
        ("unit_fluid_6", 6, "Fluid Flow & Continuity", "published", 60),
        ("unit_fluid_7", 7, "Energy & Bernoulli", "published", 70),
        ("unit_fluid_8", 8, "Pipe Flow & Siphons", "published", 80),
        ("unit_fluid_9", 9, "Momentum & Moving Vanes", "published", 90),
        ("unit_fluid_10", 10, "Fluid Machinery", "published", 100),
    ],
    "sem1_mechanics": [
        ("unit_mechanics_1", 1, "Centroids & Plane Areas", "published", 10),
        ("unit_mechanics_2", 2, "Second Moments of Area", "published", 20),
        ("unit_mechanics_3", 3, "Trusses", "published", 30),
        ("unit_mechanics_4", 4, "Beams: Shear & Bending", "published", 40),
        ("unit_mechanics_5", 5, "Kinematics & Mechanisms", "published", 50),
        ("unit_mechanics_6", 6, "Kinetics & Vibrations", "published", 60),
    ],
    "sem1_electrical": [
        ("unit_electrical_1", 1, "Units & Fundamentals", "published", 10),
        ("unit_electrical_2", 2, "DC Circuits & Analysis", "published", 20),
        ("unit_electrical_3", 3, "DC & RLC Transients", "published", 30),
        ("unit_electrical_4", 4, "AC Waveforms & Phasors", "published", 40),
        ("unit_electrical_5", 5, "AC Circuits & Impedance", "published", 50),
        ("unit_electrical_6", 6, "AC Power & Power Factor", "published", 60),
        ("unit_electrical_7", 7, "Three-Phase Circuits", "published", 70),
        ("unit_electrical_8", 8, "Measurements & Bridges", "published", 80),
        ("unit_electrical_9", 9, "Protection & Installations", "published", 90),
    ],
    "sem1_math": [
        ("unit_math_1", 1, "Number System & Inequalities", "published", 10),
        ("unit_math_7", 7, "Functions, Limits & Continuity", "published", 20),
        ("unit_math_8", 8, "Differentiability & Applications", "published", 30),
        ("unit_math_9", 9, "Sequences & Series", "published", 40),
        ("unit_math_3", 3, "Riemann & Improper Integrals", "published", 50),
        ("unit_math_10", 10, "Beta & Gamma Functions", "published", 60),
        ("unit_math_2", 2, "Differential Equations", "published", 70),
        ("unit_math_4", 4, "Vectors & 3D Geometry", "published", 80),
        ("unit_math_5", 5, "Matrices & Linear Algebra", "published", 90),
        ("unit_math_6", 6, "Complex Numbers & Analysis", "published", 100),
        ("unit_math_11", 11, "Logic & Set Theory", "published", 110),
    ],
    CS_PLACEMENT_ID: [
        ("unit_cs_10", 10, "Computer Architecture", "published", 10),
        ("unit_cs_7", 7, "Number Systems & Data", "published", 20),
        ("unit_cs_1", 1, "Algorithms & Flowcharts", "published", 30),
        ("unit_cs_2", 2, "Python Basics & Types", "published", 40),
        ("unit_cs_3", 3, "Control Flow & Loops", "published", 50),
        ("unit_cs_4", 4, "Strings & Lists", "published", 60),
        ("unit_cs_5", 5, "Functions & Recursion", "published", 70),
        ("unit_cs_9", 9, "Data Structures", "published", 80),
        ("unit_cs_8", 8, "Sorting & Searching", "published", 90),
        ("unit_cs_6", 6, "OOP & File Handling", "published", 100),
    ],
}

SET_A_PAPERS = [
    ("paper_materials_2025", "sem1_materials", "2025", "2025 (24 Batch)", "published", 70),
    ("paper_fluid_2025", "sem1_fluid", "2025", "2025 (24 Batch)", "published", 70),
    ("paper_math_2025", "sem1_math", "2025", "2025 (24 Batch)", "published", 70),
    ("paper_cs_2025", CS_PLACEMENT_ID, "2025", "2025 (24 Batch)", "published", 10),
    ("paper_electrical_model", "sem1_electrical", "Model", "Model Paper", "published", 10),
]


def sql_str(value: str) -> str:
    return value.replace("'", "''")


def build_sql() -> str:
    lines = [
        "BEGIN;",
        (
            "INSERT INTO public.curriculum_modules (id, label, description, color, icon, content_kind, status, sort_order) "
            "VALUES ('electrical', 'Electrical Fundamentals', "
            "'EE1040 · DC circuits, transients, AC theory, three-phase systems, measurements & installations', "
            "'#f59e0b', 'book', 'none', 'published', 6) "
            "ON CONFLICT (id) DO UPDATE SET label = EXCLUDED.label, description = EXCLUDED.description, "
            "color = EXCLUDED.color, icon = EXCLUDED.icon, content_kind = EXCLUDED.content_kind, "
            "status = 'published', sort_order = EXCLUDED.sort_order;"
        ),
        (
            "INSERT INTO public.curriculum_placements (id, module_id, semester_id, department_id, stream_id, status, sort_order, auto_enroll) "
            "VALUES ('sem1_electrical', 'electrical', 'sem1', NULL, NULL, 'published', 6, false) "
            "ON CONFLICT (id) DO UPDATE SET status = 'published', sort_order = EXCLUDED.sort_order;"
        ),
    ]

    for placement_id, rows in UNITS.items():
        for u_id, u_key, u_label, status, sort_order in rows:
            lines.append(
                "INSERT INTO public.curriculum_units (id, placement_id, unit_key, label, status, sort_order) "
                f"VALUES ('{sql_str(u_id)}', '{sql_str(placement_id)}', {u_key}, '{sql_str(u_label)}', '{sql_str(status)}', {sort_order}) "
                "ON CONFLICT (placement_id, unit_key) DO UPDATE SET "
                "label = EXCLUDED.label, status = EXCLUDED.status, sort_order = EXCLUDED.sort_order;"
            )

    lines.append(
        f"UPDATE public.curriculum_units SET status = 'archived', sort_order = 110 "
        f"WHERE placement_id = '{CS_PLACEMENT_ID}' AND unit_key = 11;"
    )

    for p_id, placement_id, paper_key, label, status, sort_order in SET_A_PAPERS:
        lines.append(
            "INSERT INTO public.curriculum_papers (id, placement_id, paper_key, label, status, sort_order) "
            f"VALUES ('{sql_str(p_id)}', '{sql_str(placement_id)}', '{sql_str(paper_key)}', '{sql_str(label)}', '{sql_str(status)}', {sort_order}) "
            "ON CONFLICT (placement_id, paper_key) DO NOTHING;"
        )

    lines.append("UPDATE public.curriculum_revision SET revision = revision + 1 WHERE singleton;")
    lines.append("COMMIT;")
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    sql_script = build_sql()
    with open(".local-seed.sql", "w", encoding="utf-8") as f:
        f.write(sql_script)

    print("Running SQL script via Supabase CLI...")
    result = subprocess.run(
        [
            "npx.cmd",
            "supabase",
            "db",
            "query",
            f"--remote={PROJECT_REF}",
            "-f",
            ".local-seed.sql",
        ],
        capture_output=True,
        text=True,
        shell=True,
    )

    if result.returncode == 0:
        print("Seed successful!")
    else:
        print("Seed failed:")
        print(result.stderr)
