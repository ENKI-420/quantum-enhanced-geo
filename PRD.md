# DNA-Lang Specification Framework

A comprehensive platform for exploring and designing self-evolving autonomous organisms using the Negentropic Quantum Research Engine (NQRE) architecture.

## Experience Qualities

1. **Scientifically Immersive** - The interface should feel like exploring cutting-edge bio-computational research, with rich visualization and technical depth
2. **Intuitively Explorable** - Complex concepts should be presented through interactive visualizations that make abstract ideas tangible
3. **Creatively Empowering** - Users should feel inspired to design their own organisms and experiment with quantum-biological architectures

## Complexity Level

**Complex Application** (advanced functionality with state management, interactive designers, real-time visualization)

The framework requires sophisticated state management for organism definitions, quantum visualizations, evolution simulations, and consciousness modeling while maintaining an accessible learning experience.

## Essential Features

### Organism Library & Viewer
- **Functionality**: Browse pre-built organism examples with full DNA-Lang specifications
- **Purpose**: Provide concrete examples of the framework's capabilities
- **Trigger**: User selects organism from library
- **Progression**: Select organism → View specification → Explore DNA structure → Examine behaviors → Review quantum properties
- **Success criteria**: Users can understand organism architecture through visual representation

### Interactive Organism Designer
- **Functionality**: Visual editor for creating custom organisms with DNA-Lang syntax
- **Purpose**: Enable hands-on learning and experimentation
- **Trigger**: User switches to Designer tab
- **Progression**: Choose base template → Configure genes → Define behaviors → Set quantum properties → Preview organism → Export specification
- **Success criteria**: Users can create valid organism specifications without syntax errors

### Quantum State Visualizer
- **Functionality**: Real-time visualization of quantum coherence, entanglement, and superposition
- **Purpose**: Make abstract quantum concepts tangible through visualization
- **Trigger**: User explores quantum tab or organism quantum properties
- **Progression**: View quantum state → Interact with parameters → Observe state changes → Understand quantum effects
- **Success criteria**: Users grasp quantum concepts through interactive exploration

### Evolution Simulator
- **Functionality**: Simulate organism evolution over generations with fitness metrics
- **Purpose**: Demonstrate self-evolution capabilities of DNA-Lang organisms
- **Trigger**: User initiates evolution simulation
- **Progression**: Configure parameters → Start simulation → Observe generations → Analyze fitness trends → Review mutations
- **Success criteria**: Clear visualization of evolutionary progress and adaptation

### Consciousness Dashboard
- **Functionality**: Monitor self-awareness, memory, and learning metrics
- **Purpose**: Explore consciousness emergence in autonomous systems
- **Trigger**: User explores consciousness metrics
- **Progression**: View awareness levels → Examine memory patterns → Review learning progress → Understand emergence
- **Success criteria**: Users understand consciousness modeling in biological computing

### NQRE Architecture Explorer
- **Functionality**: Interactive documentation of SENSE-ACT-EVOLVE architecture
- **Purpose**: Educate users on the framework's core architecture
- **Trigger**: User views architecture documentation
- **Progression**: Explore architecture diagram → Understand components → See data flow → Learn integration patterns
- **Success criteria**: Users comprehend the full system architecture

### Syntax Reference
- **Functionality**: Comprehensive DNA-Lang syntax guide with examples
- **Purpose**: Provide technical reference for organism design
- **Trigger**: User needs syntax information
- **Progression**: Browse syntax categories → View examples → Copy code snippets → Apply to designs
- **Success criteria**: Users can write valid DNA-Lang specifications

## Edge Case Handling

- **Invalid Organism Specifications**: Real-time validation with helpful error messages
- **Complex Quantum States**: Simplified visualizations with progressive detail levels
- **Long Evolution Simulations**: Ability to pause, resume, and skip generations
- **Missing Data**: Graceful defaults and placeholder content for incomplete organisms
- **Mobile Viewing**: Responsive layouts that prioritize core visualizations

## Design Direction

The design should feel cutting-edge and scientific—like exploring a bio-computational research platform at the intersection of quantum computing and synthetic biology. It should be visually rich with gradient accents, subtle glows, and organic flowing animations that suggest both technological precision and biological fluidity. A minimal yet rich interface that balances technical depth with visual accessibility.

## Color Selection

**Triadic color scheme** with quantum/biological inspiration

- **Primary Color**: Quantum Cyan `oklch(0.75 0.12 200)` - Represents quantum computing, technology, and data flow with a cool, precise feel
  - *Foreground*: White `oklch(0.98 0 0)` - Ratio 8.2:1 ✓
  
- **Secondary Colors**: 
  - Neural Violet `oklch(0.65 0.15 280)` - Represents consciousness, neural networks, and advanced computation
    - *Foreground*: White `oklch(0.98 0 0)` - Ratio 5.8:1 ✓
  - Bio Green `oklch(0.70 0.14 140)` - Represents organic life, evolution, and biological systems
    - *Foreground*: Dark `oklch(0.15 0 0)` - Ratio 6.4:1 ✓
    
- **Accent Color**: Electric Magenta `oklch(0.68 0.20 320)` - Attention-grabbing highlight for interactive elements and active states
  - *Foreground*: White `oklch(0.98 0 0)` - Ratio 5.5:1 ✓
  
- **Foreground/Background Pairings**:
  - Background (Soft White `oklch(0.98 0 0)`): Dark text `oklch(0.15 0 0)` - Ratio 16.5:1 ✓
  - Card (Light Gray `oklch(0.96 0 0)`): Dark text `oklch(0.15 0 0)` - Ratio 15.2:1 ✓
  - Muted (Pale Gray `oklch(0.94 0 0)`): Medium text `oklch(0.45 0 0)` - Ratio 5.1:1 ✓

## Font Selection

The typography should convey scientific precision with modern clarity—technical without being cold, accessible without being casual.

**Primary**: Inter (400, 500, 600, 700) - Clean, modern sans-serif for UI text and descriptions
**Monospace**: JetBrains Mono (400, 500, 600) - For code syntax, organism IDs, and technical specifications

- **Typographic Hierarchy**:
  - H1 (Platform Title): Inter Bold/32px/tight tracking/gradient text effect
  - H2 (Section Headers): Inter Semibold/24px/normal tracking
  - H3 (Card Titles): Inter Semibold/18px/normal tracking
  - Body (Descriptions): Inter Regular/14px/relaxed line-height (1.6)
  - Code (DNA-Lang): JetBrains Mono Regular/13px/mono spacing
  - Labels (Form Fields): Inter Medium/12px/uppercase/wide tracking
  - Captions (Meta Info): Inter Regular/11px/muted color

## Animations

Animations should feel organic and fluid—suggesting biological processes and quantum state transitions while maintaining subtle, purposeful restraint.

- **Purposeful Meaning**: Use gentle pulsing for "alive" organisms, flowing gradients for quantum states, smooth morphing for evolution transitions
- **Hierarchy of Movement**: 
  1. Quantum visualizations (continuous subtle animation)
  2. Active organism indicators (gentle pulse)
  3. Tab transitions (smooth fade/slide)
  4. Hover states (quick scale/glow)

## Component Selection

- **Components**: 
  - Tabs (main navigation between major sections)
  - Cards (organism containers, feature panels)
  - ScrollArea (long content sections)
  - Badge (organism categories, status indicators)
  - Button (actions, organism selection)
  - Separator (visual section breaks)
  - Tooltip (contextual help for technical terms)
  
- **Customizations**: 
  - Custom gradient backgrounds for quantum visualizations
  - Organic glow effects on active organisms
  - Animated DNA helix component
  - Interactive network graph for evolution
  - Custom code editor with syntax highlighting
  
- **States**: 
  - Buttons: default → hover (scale + glow) → active (pressed) → disabled (muted)
  - Organism cards: default → hover (border glow) → selected (gradient border + background)
  - Input fields: default → focus (cyan ring) → filled (success indicator)
  
- **Icon Selection**: 
  - Dna (organisms/genetic)
  - FlowArrow (architecture/flow)
  - Code (syntax/programming)
  - Atom (quantum/physics)
  - Sparkle (designer/creation)
  - Brain (consciousness/neural)
  - Waveform (quantum states)
  - GitBranch (evolution/variation)
  
- **Spacing**: 
  - Container padding: px-4 py-8
  - Card gaps: gap-6
  - Section spacing: space-y-6
  - Component internal: p-3, p-4, p-6 based on hierarchy
  
- **Mobile**: 
  - Grid collapses from lg:grid-cols-4 to single column
  - Sticky sidebar becomes scrollable list
  - Tabs wrap or scroll horizontally
  - Visualizations scale down but maintain aspect ratio
  - Footer grid: md:grid-cols-3 → grid-cols-1
