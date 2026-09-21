import subprocess
import json

placements = {
    'materials': 'sem1_materials',
    'mechanics': 'sem1_mechanics',
    'fluid': 'sem1_fluid',
    'math': 'sem1_math'
}

units = {
    'materials': {1:'Atomic Bonding', 2:'Crystal Structure', 3:'Mechanical Properties', 4:'Degradation', 5:'Selection of Materials', 6:'Electrical Properties', 7:'Nanotechnology', 8:'Functional Properties'},
    'mechanics': {1:'Kinematics & Dynamics', 2:'Forces & Energy', 3:'Structures & Rotation'},
    'fluid': {1:'Fluid Properties & Flow Types', 2:'Hydrostatics & Pressure', 3:'Viscous & Pipe Flow'},
    'math': {1:'Real Analysis', 2:'ODEs', 3:'Riemann Integration', 4:'Vectors', 5:'Matrices', 6:'Complex Numbers'}
}

papers = ['2018', '2019', '2020', '2021', '2022', '2023', '2024']

sql_commands = ["BEGIN;"]

for module, placement_id in placements.items():
    # Insert Units
    for u_key, u_label in units[module].items():
        u_id = f"unit_{module}_{u_key}"
        sql = f"INSERT INTO public.curriculum_units (id, placement_id, unit_key, label, status, sort_order) VALUES ('{u_id}', '{placement_id}', {u_key}, '{u_label}', 'published', {u_key}0) ON CONFLICT (placement_id, unit_key) DO UPDATE SET label = EXCLUDED.label, status = 'published';"
        sql_commands.append(sql)

    # Insert Papers
    for i, year in enumerate(papers):
        p_id = f"paper_{module}_{year}"
        sql = f"INSERT INTO public.curriculum_papers (id, placement_id, paper_key, label, status, sort_order) VALUES ('{p_id}', '{placement_id}', '{year}', '{year}', 'published', {i}0) ON CONFLICT (placement_id, paper_key) DO UPDATE SET status = 'published';"
        sql_commands.append(sql)

sql_commands.append("COMMIT;")

sql_script = "\n".join(sql_commands)
with open(".local-seed.sql", "w") as f:
    f.write(sql_script)

print("Running SQL script via Supabase CLI...")
result = subprocess.run([
    "npx.cmd", "supabase", "db", "query", "--linked", "--project-ref", "zjjvtqcuaqyccxdklvbs", "-f", ".local-seed.sql"
], capture_output=True, text=True, shell=True)

if result.returncode == 0:
    print("Seed successful!")
else:
    print("Seed failed:")
    print(result.stderr)
