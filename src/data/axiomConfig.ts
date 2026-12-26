import type { AxiomProjectKnowledge } from '../components/AxiomCopilot';

export const SILICON_AXIOM_KNOWLEDGE: AxiomProjectKnowledge = {
  projectId: 'silicon-universe',
  projectName: 'SILICON UNIVERSE — AD102 GPU Lab',
  accentHex: '#d4a373',
  bottomOffsetPx: 62,
  welcomeMessage:
    'Welcome! Main **AXIOM** hoon — **SILICON UNIVERSE** (Created by **Abhishek**) ka semiconductor & GPU microarchitecture guide.\n\nMujhse **AD102 die**, **GPC/TPC/SM**, **CUDA/Tensor/RT Cores**, **MOSFET inversion**, **6T SRAM / 1T1C DRAM**, ya kisi bhi **13 physics simulators** ke baare me pooch sakte ho!',
  suggestedPrompts: [
    'How does an SM (sm_89) execute threads?',
    'Explain how a MOSFET turns ON with V_GS',
    'What is the difference between SRAM and DRAM?',
    'How do Tensor Cores speed up AI matrix math?',
  ],
  contextDossier: JSON.stringify({
    project: 'SILICON UNIVERSE — Interactive GPU Architecture & Semiconductor Lab',
    creator: 'Abhishek (GitHub: coder0010-cmd)',
    referenceProfile: 'NVIDIA Ada Lovelace AD102 (Compute Capability 8.9 / sm_89): 76.3B transistors, 608.4 mm2 die area, 12 GPCs, 72 TPCs, 144 SMs (full die), 96 MB L2 cache crossbar, 12 memory controllers/PHYs, PCIe Gen 4, Display Engine, NVENC/NVDEC (no NVLink on RTX 4090 class consumer AD102).',
    nestedScales3D: [
      'L0: Physical RTX-class GPU card (20 selectable parts: fans, blades, heatsink, heat pipes, vapor chamber, TIM, backplate, PCB, copper planes, traces, solder joints, VRAM GDDR6X, VRM, MOSFETs, inductors, caps, PCIe x16, 12VHPWR)',
      'L1: AD102 full-die floorplan (GPCs, L2 cache crossbar, memory controllers, ROPs, GigaThread)',
      'L2: GPC (Raster Engine + TPCs)',
      'L3: TPC (PolyMorph Engine + 2 SMs)',
      'L4: SM sm_89 (128 FP32 CUDA cores, 4 Tensor Cores, 1 RT Core, 4 TMUs, 2 FP64 cores, 256 KB Register File, 128 KB L1/Shared, 4 warp schedulers)',
      'L5: CUDA FMA ALU pipeline (D = A*B + C)',
      'L6: CMOS NOT / NAND logic gates',
      'L7: Dynamic 3D MOSFET cross-section (V_GS forms inversion channel, depletion region & drifting electrons)',
      'L8: 6T SRAM & 1T1C DRAM memory bitcells',
      'L9: Diamond-cubic Silicon crystal lattice with P/B dopants',
    ],
    simulators13: ['MOSFET I_D-V_DS', 'CMOS Inverter VTC', 'Logic Gates/Adder/DFF', 'Bandgap (Varshni)', 'PN Junction', '6T SRAM', '1T1C DRAM Refresh', 'GPU Thermal R_th Chain', 'Quadratic Power & VRM', 'Memory Hierarchy', 'Warp Scheduling & Divergence', 'BVH Ray Tracing', 'Tensor Core 4x4 MMA'],
    physicsDomains: 'Quantum bands/Fermi/tunneling, Solid-state doping, Semiconductor PN/MOSFET, Electrostatics, Electrodynamics, EM/crosstalk, Circuits (Ohm/KVL/RLC), Thermodynamics, Heat transfer, Materials, Photolithography & BEOL fabrication.',
    controls: 'Explode sliders (Cooler/Backplate/PCB/Die/Memory), Cutaway, X-Ray, Isolate, Hide/Show, Beginner/Engineering mode, Ctrl+K Search, Enter Inside / Back Up hierarchy navigation.',
  }),
  faqs: [
    {
      keywords: ['sm', 'warp', 'cuda', 'thread', 'sm_89', 'ad102', 'gpc', 'tpc'],
      answer:
        'Inside the **AD102 (`sm_89`)** reference profile:\n• **12 GPCs → 72 TPCs → 144 SMs** (full die).\n• Each SM packs **128 FP32 CUDA cores**, **4 Tensor Cores**, **1 RT Core**, **4 TMUs**, **256 KB Register File**, and **128 KB L1/Shared Memory**.\n• Work executes in **Warps of 32 threads** managed by **4 Warp Schedulers** (SIMT). Click **Enter Inside** on any GPC/TPC/SM in 3D to drill right in!',
    },
    {
      keywords: ['mosfet', 'vgs', 'transistor', 'threshold', 'inversion', 'channel', 'cmos'],
      answer:
        'In an **n-channel MOSFET**: when gate voltage `V_GS < V_th`, no conducting channel exists (OFF). Once `V_GS >= V_th`, the electric field pulls electrons into the p-type surface, forming an **inversion channel** connecting Source to Drain (ON). Try dragging the `V_GS` slider in the **MOSFET 3D Lab** or **Transistor Simulator**!',
    },
    {
      keywords: ['sram', 'dram', 'memory', 'cache', 'vram', 'refresh', 'capacitor'],
      answer:
        '• **6T SRAM** (Registers, L1, L2): Uses 6 cross-coupled transistors per bit — ultra-fast, zero refresh needed, larger silicon area.\n• **1T1C DRAM / GDDR6X** (VRAM): Uses 1 access transistor + 1 tiny capacitor per bit — super dense & cheap, but charge leaks so it needs periodic **refresh cycles**!',
    },
    {
      keywords: ['tensor', 'mma', 'matrix', 'ai', 'ray', 'bvh', 'rt core'],
      answer:
        '• **Tensor Cores** accelerate fused matrix multiply-accumulate (`D = A × B + C`) in FP16/BF16/FP8/INT8 — the heartbeat of modern AI training & inference.\n• **RT Cores** accelerate hardware **BVH (Bounding Volume Hierarchy)** tree traversal and ray-triangle intersection checks for real-time ray tracing.',
    },
    {
      keywords: ['who', 'creator', 'abhishek', 'built', 'owner'],
      answer:
        '**SILICON UNIVERSE** is created and engineered by **Abhishek Jha** (`coder0010-cmd`), grounded in official NVIDIA Ada Lovelace (`AD102`, `sm_89`) documentation.',
    },
  ],
};
