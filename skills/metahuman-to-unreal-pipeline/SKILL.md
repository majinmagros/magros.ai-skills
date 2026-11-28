---
name: metahuman-to-unreal-pipeline
description: Use when exporting Blender FBX through MetaHuman Identity, body setup, animation retarget to UE5 blueprint setup, character BP, AnimBP, IK rig reference, virtual bones and foot locking. Triggers on "metahuman to unreal pipeline", "metahuman export unreal", "metahuman fbx export", "metahuman blender to unreal", "metahuman unreal pipeline", "metahuman blueprint setup", "metahuman character bp", "metahuman anim bp", "metahuman camera setup", "metahuman ik rig reference".
metadata:
  origin: AUTORAL
  source_docs:
    - https://www.youtube.com/watch?v=J2LkNI2MzKM (Joy Dev Studio video)
    - https://docs.unrealengine.com/5.7/en-US/metaHumanExport/
    - https://docs.unrealengine.com/5.7/en-US/metaHumanFBXExport/
    - https://docs.unrealengine.com/5.7/en-US/metaHumanInUnrealEngine/
    - https://docs.unrealengine.com/5.7/en-US/metaHumanBlueprint/
    - https://docs.unrealengine.com/5.7/en-US/metaHumanAnimation/
  platforms: [claude-code, opencode, cursor, codex, gemini-cli, hermes, openclaw]
  requires_adapters: [hooks, commands]
---

# MetaHuman to Unreal Pipeline - Pipeline MetaHuman Unreal Engine 5

Pipeline completo MetaHuman to Unreal Engine 5: FBX export (Blender) to MetaHuman Identity to Body setup to Animation retarget to UE5 BP setup (camera, movement, virtual bones foot locking).

## Quando usar (gatilhos concretos)

- "MetaHuman to Unreal pipeline"
- "MetaHuman export Unreal"
- "MetaHuman FBX export"
- "MetaHuman Blender to Unreal"
- "MetaHuman Unreal pipeline"
- "MetaHuman FBX export Blender"
- "MetaHuman blueprint setup" / "MetaHuman character blueprint"
- "MetaHuman character BP" / "MetaHuman anim BP"
- "MetaHuman camera setup" / "MetaHuman IK rig reference"

## Quando NÃO usar

- MetaHuman Identity Solve use metahuman-identity-pipeline
- Animation retarget use metahuman-animation-retarget
- Hyper3D Rodin pipeline use hyper3d-rodin-pipeline

## Pipeline Overview

```
METAHUMAN CREATOR -> FBX EXPORT -> BLENDER PREP -> UNREAL IMPORT -> BP SETUP -> ANIM RETARGET -> VIRTUAL BONES -> FOOT LOCKING -> PLAYABLE CHARACTER
```

## Stage 1: MetaHuman Creator to Export

### Export Settings (MetaHuman Creator)

```python
# metahuman_export.py
class MetaHumanExporter:
    def __init__(self):
        self.export_options = {
            "format": "fbx",
            "quality": "high",
            "include_rig": True,
            "include_blendshapes": True,
            "include_eye_rig": True,
            "include_tongue_rig": True,
            "texture_resolution": 2048,
            "lod_levels": 3,
            "export_morph_targets": True,
            "export_animations": False,
            "embed_textures": True,
            "embed_materials": True
        }

    def export_metahuman(self, metahuman_asset, output_path, options=None):
        pass  # Implementation details
```

## Stage 2: UE5 Blueprint setup (absorvido de `metahuman-unreal-blueprint`)

Skeletal Mesh → Character BP → AnimBP → IK Rig reference → Virtual Bones → Foot Locking → playable.

- **Character BP** (`scripts/character_bp.py`): Mesh + Camera (FOV 90, pawn rotation) + SpringArm (300, lag) + Movement (walk 600, crouch 300, jump 600, orient-to-movement) + Capsule (96×34); compile + save.
- **AnimBP** (`scripts/anim_bp_setup.py`): factory create + IK Rig ref var + Virtual Bones + Foot Locking + Locomotion SM (Idle/Walk/Run/Crouch/Jump/Fall via Speed/IsInAir/IsCrouching).
- **VB + Foot Locking** (`scripts/virtual_bones_footlocking.py`, `scripts/foot_locking_ik.py`): `vbot`, `vb_fk_r/l`, `vb_ik_r/l` opcionais; GetSocketTransform → LineTrace → Branch → VectorSubtract → TwoBoneIK (thigh→foot, joint calf).
- **Orquestração** (`scripts/complete_blueprint_setup.py`, `scripts/metahuman_unreal_blueprint_pipeline.py`): `setup_complete_metahuman(mesh)` — BP → AnimBP → retarget → VB → foot locking → default pawn no GameMode. Retorna `character_bp`, `anim_bp`, `virtual_bones`.

## Checklist de entrega

- [ ] `scripts/character_bp.py`, `scripts/anim_bp_setup.py`
- [ ] `scripts/virtual_bones_footlocking.py`, `scripts/foot_locking_ik.py`
- [ ] `scripts/complete_blueprint_setup.py`, `scripts/metahuman_unreal_blueprint_pipeline.py`
- [ ] Testes de integração com Unreal Engine 5.7+

## Referências oficiais

- [Joy Dev Studio Video](https://www.youtube.com/watch?v=J2LkNI2MzKM)
- [MetaHuman Blueprint](https://docs.unrealengine.com/5.7/en-US/metaHumanBlueprint/)
- [MetaHuman Animation](https://docs.unrealengine.com/5.7/en-US/metaHumanAnimation/)
