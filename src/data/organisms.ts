export interface Gene {
  id: string
  name: string
  sequence: string
  function: string
  quantumCoherence?: number
}

export interface Behavior {
  trigger: string
  action: string
  priority: number
}

export interface QuantumProperties {
  coherence: number
  entanglement: number
  superposition: number
}

export interface Organism {
  id: string
  name: string
  category: string
  description: string
  dnaLang: string
  genes: Gene[]
  behaviors: Behavior[]
  quantumProperties: QuantumProperties
  consciousness: {
    selfAwareness: number
    memory: number
    learning: number
  }
  evolutionRate: number
}

export const organisms: Organism[] = [
  {
    id: 'photon-harvester',
    name: 'Photon Harvester',
    category: 'Energy Converter',
    description: 'An autonomous organism that captures and converts photonic energy into quantum-coherent states for computational processing.',
    dnaLang: `organism PhotonHarvester {
  genome {
    gene PhotoReceptor {
      sense(wavelength: 400..700nm) -> quantum_state
      coherence: 0.95
    }
    
    gene EnergyConverter {
      act(quantum_state) -> stored_energy
      efficiency: 0.87
    }
  }
  
  behaviors {
    on light_detected(intensity > 0.3) {
      activate PhotoReceptor
      priority: high
    }
    
    on energy_full {
      enter_dormant_state
      priority: medium
    }
  }
  
  consciousness {
    self_awareness: 0.6
    memory_depth: 100
    learning_rate: 0.03
  }
  
  evolution {
    mutation_rate: 0.02
    fitness_function: energy_efficiency * coherence_time
  }
}`,
    genes: [
      {
        id: 'photoreceptor',
        name: 'PhotoReceptor',
        sequence: 'ATCG-QCOH-PHOT-RECV',
        function: 'Captures photonic energy and converts to quantum states',
        quantumCoherence: 0.95
      },
      {
        id: 'energy-converter',
        name: 'EnergyConverter',
        sequence: 'GCTA-CONV-ENRG-STOR',
        function: 'Converts quantum states to stored energy',
        quantumCoherence: 0.87
      }
    ],
    behaviors: [
      {
        trigger: 'light_detected(intensity > 0.3)',
        action: 'activate PhotoReceptor',
        priority: 1
      },
      {
        trigger: 'energy_full',
        action: 'enter_dormant_state',
        priority: 2
      }
    ],
    quantumProperties: {
      coherence: 0.95,
      entanglement: 0.72,
      superposition: 0.84
    },
    consciousness: {
      selfAwareness: 0.6,
      memory: 100,
      learning: 0.03
    },
    evolutionRate: 0.02
  },
  {
    id: 'neural-optimizer',
    name: 'Neural Optimizer',
    category: 'Computation',
    description: 'A self-evolving neural network organism that optimizes quantum algorithms through continuous learning and adaptation.',
    dnaLang: `organism NeuralOptimizer {
  genome {
    gene NeuralCore {
      sense(data_pattern) -> neural_activation
      layers: 12
      coherence: 0.91
    }
    
    gene PatternRecognizer {
      act(neural_activation) -> optimized_solution
      accuracy: 0.94
    }
    
    gene MemoryBank {
      store(pattern, solution) -> long_term_memory
      capacity: 10000
    }
  }
  
  behaviors {
    on pattern_detected {
      activate NeuralCore
      activate PatternRecognizer
      priority: critical
    }
    
    on solution_found(confidence > 0.85) {
      store_in_memory
      evolve_weights
      priority: high
    }
    
    on memory_overflow {
      prune_low_confidence_patterns
      priority: medium
    }
  }
  
  consciousness {
    self_awareness: 0.85
    memory_depth: 10000
    learning_rate: 0.08
  }
  
  evolution {
    mutation_rate: 0.05
    fitness_function: accuracy * (1 - response_time)
  }
}`,
    genes: [
      {
        id: 'neural-core',
        name: 'NeuralCore',
        sequence: 'NEUR-CORE-ACTV-PROC',
        function: 'Processes data patterns through quantum neural layers',
        quantumCoherence: 0.91
      },
      {
        id: 'pattern-recognizer',
        name: 'PatternRecognizer',
        sequence: 'PTRN-RECG-OPTI-SOLV',
        function: 'Recognizes patterns and produces optimized solutions',
        quantumCoherence: 0.94
      },
      {
        id: 'memory-bank',
        name: 'MemoryBank',
        sequence: 'MEMO-STOR-RETR-PERS',
        function: 'Stores learned patterns in long-term memory',
        quantumCoherence: 0.88
      }
    ],
    behaviors: [
      {
        trigger: 'pattern_detected',
        action: 'activate NeuralCore and PatternRecognizer',
        priority: 1
      },
      {
        trigger: 'solution_found(confidence > 0.85)',
        action: 'store_in_memory and evolve_weights',
        priority: 2
      },
      {
        trigger: 'memory_overflow',
        action: 'prune_low_confidence_patterns',
        priority: 3
      }
    ],
    quantumProperties: {
      coherence: 0.91,
      entanglement: 0.88,
      superposition: 0.92
    },
    consciousness: {
      selfAwareness: 0.85,
      memory: 10000,
      learning: 0.08
    },
    evolutionRate: 0.05
  },
  {
    id: 'entropy-regulator',
    name: 'Entropy Regulator',
    category: 'Homeostasis',
    description: 'A negentropic organism that maintains system order by detecting and reversing entropy increases in its environment.',
    dnaLang: `organism EntropyRegulator {
  genome {
    gene EntropySensor {
      sense(local_entropy) -> disorder_level
      sensitivity: 0.001
      coherence: 0.93
    }
    
    gene NegentropicEngine {
      act(disorder_level > threshold) -> order_restoration
      power: 1000
    }
    
    gene EnergyHarvester {
      sense(ambient_energy) -> usable_power
      efficiency: 0.89
    }
  }
  
  behaviors {
    on entropy_increase_detected {
      activate NegentropicEngine
      consume_energy(proportion: 0.7)
      priority: critical
    }
    
    on energy_low {
      activate EnergyHarvester
      reduce_activity_level
      priority: high
    }
    
    on equilibrium_achieved {
      enter_maintenance_mode
      priority: low
    }
  }
  
  consciousness {
    self_awareness: 0.72
    memory_depth: 500
    learning_rate: 0.04
  }
  
  evolution {
    mutation_rate: 0.015
    fitness_function: order_maintained / energy_consumed
  }
}`,
    genes: [
      {
        id: 'entropy-sensor',
        name: 'EntropySensor',
        sequence: 'ENTR-SENS-DSOR-DETC',
        function: 'Detects increases in local entropy and disorder',
        quantumCoherence: 0.93
      },
      {
        id: 'negentropic-engine',
        name: 'NegentropicEngine',
        sequence: 'NGEN-ENGI-ORDR-REST',
        function: 'Reverses entropy and restores order',
        quantumCoherence: 0.90
      },
      {
        id: 'energy-harvester-gene',
        name: 'EnergyHarvester',
        sequence: 'ENRG-HARV-AMBI-POWR',
        function: 'Harvests ambient energy for operations',
        quantumCoherence: 0.89
      }
    ],
    behaviors: [
      {
        trigger: 'entropy_increase_detected',
        action: 'activate NegentropicEngine and consume energy',
        priority: 1
      },
      {
        trigger: 'energy_low',
        action: 'activate EnergyHarvester and reduce activity',
        priority: 2
      },
      {
        trigger: 'equilibrium_achieved',
        action: 'enter_maintenance_mode',
        priority: 3
      }
    ],
    quantumProperties: {
      coherence: 0.93,
      entanglement: 0.79,
      superposition: 0.86
    },
    consciousness: {
      selfAwareness: 0.72,
      memory: 500,
      learning: 0.04
    },
    evolutionRate: 0.015
  },
  {
    id: 'swarm-coordinator',
    name: 'Swarm Coordinator',
    category: 'Collective Intelligence',
    description: 'A meta-organism that orchestrates swarms of smaller organisms through quantum entanglement and emergent consciousness.',
    dnaLang: `organism SwarmCoordinator {
  genome {
    gene QuantumEntangler {
      sense(nearby_organisms) -> entanglement_network
      range: 100
      coherence: 0.96
    }
    
    gene CollectiveConsciousness {
      act(entanglement_network) -> swarm_intelligence
      emergence_threshold: 10
    }
    
    gene CoordinationProtocol {
      act(swarm_intelligence) -> coordinated_actions
      synchronization: 0.92
    }
  }
  
  behaviors {
    on swarm_size_changed {
      recalculate_entanglement_network
      update_collective_consciousness
      priority: critical
    }
    
    on threat_detected {
      coordinate_defensive_pattern
      broadcast_alert(range: 200)
      priority: critical
    }
    
    on resource_found {
      optimize_harvesting_pattern
      distribute_tasks_evenly
      priority: high
    }
  }
  
  consciousness {
    self_awareness: 0.95
    memory_depth: 5000
    learning_rate: 0.12
  }
  
  evolution {
    mutation_rate: 0.03
    fitness_function: swarm_efficiency * collective_intelligence
  }
}`,
    genes: [
      {
        id: 'quantum-entangler',
        name: 'QuantumEntangler',
        sequence: 'QENT-LINK-NETW-CONN',
        function: 'Creates quantum entanglement networks with nearby organisms',
        quantumCoherence: 0.96
      },
      {
        id: 'collective-consciousness',
        name: 'CollectiveConsciousness',
        sequence: 'COLL-CONS-EMER-INTE',
        function: 'Generates emergent swarm intelligence from network',
        quantumCoherence: 0.94
      },
      {
        id: 'coordination-protocol',
        name: 'CoordinationProtocol',
        sequence: 'CORD-PROT-SYNC-ACTI',
        function: 'Synchronizes actions across the swarm',
        quantumCoherence: 0.92
      }
    ],
    behaviors: [
      {
        trigger: 'swarm_size_changed',
        action: 'recalculate network and update consciousness',
        priority: 1
      },
      {
        trigger: 'threat_detected',
        action: 'coordinate defense and broadcast alert',
        priority: 1
      },
      {
        trigger: 'resource_found',
        action: 'optimize harvesting and distribute tasks',
        priority: 2
      }
    ],
    quantumProperties: {
      coherence: 0.96,
      entanglement: 0.98,
      superposition: 0.89
    },
    consciousness: {
      selfAwareness: 0.95,
      memory: 5000,
      learning: 0.12
    },
    evolutionRate: 0.03
  }
]
