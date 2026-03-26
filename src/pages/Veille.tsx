import { Atom, Zap, Lock, Microscope, Cpu, AlertCircle, Target } from 'lucide-react';

function Veille() {
  const pilliers = [
    {
      titre: "Le Qubit (Quantum Bit)",
      description: "L'unité de base du calcul quantique",
      details: [
        "Un bit classique vaut soit 0, soit 1 (comme un interrupteur)",
        "Un qubit peut valoir 0, 1, ou les deux en même temps",
        "C'est la différence fondamentale avec l'informatique classique"
      ],
      icon: Atom
    },
    {
      titre: "La Superposition (La puissance)",
      description: "La capacité à traiter plusieurs états simultanément",
      details: [
        "L'analogie de la pièce : un bit classique est une pièce posée (Pile OU Face)",
        "Un qubit est une pièce qui tourne (Pile ET Face en même temps)",
        "Avec 2 qubits : traite 4 états simultanés vs 1 seul pour les bits classiques",
        "Avec 50 qubits : gère 2^50 états (millions de milliards) en parallèle"
      ],
      icon: Zap
    },
    {
      titre: "L'Intrication (Le lien)",
      description: "Deux qubits deviennent liés, peu importe la distance",
      details: [
        "Si tu modifies l'état d'un qubit, l'autre change instantanément",
        "Cela fonctionne même si les qubits sont à l'autre bout de l'univers",
        "Permet aux qubits de travailler ensemble comme un système ultra-puissant"
      ],
      icon: Cpu
    }
  ];

  const useCases = [
    {
      titre: "Cybersécurité",
      icon: Lock,
      description: "Impact révolutionnaire sur la sécurité informatique",
      probleme: "Les cryptages actuels (RSA) reposent sur la difficulté de factoriser de très grands nombres. Un PC classique mettrait des millions d'années à casser une clé RSA.",
      solution: "Un ordinateur quantique pourrait théoriquement le faire en quelques minutes grâce à l'Algorithme de Shor.",
      impact: "Nécessité de développer une cryptographie post-quantique"
    },
    {
      titre: "Chimie et Santé",
      icon: Microscope,
      description: "Simulation et création de nouveaux médicaments",
      probleme: "Les molécules suivent des lois quantiques que les ordinateurs classiques simulent difficilement.",
      solution: "Un ordinateur quantique simule naturellement les molécules et leurs comportements quantiques.",
      impact: "Accélération de la création de nouveaux traitements médicaux"
    },
    {
      titre: "Optimisation (Logistique/Finance)",
      icon: Target,
      description: "Résolution de problèmes complexes en temps réel",
      probleme: "Calculer le trajet parfait pour 10 000 camions de livraison ou optimiser des portefeuilles boursiers est extrêmement coûteux.",
      solution: "Les ordinateurs quantiques peuvent traiter ces problèmes combinatoires massifs en parallèle.",
      impact: "Gains d'efficacité majeurs en logistique et gestion financière"
    }
  ];

  const defis = [
    {
      titre: "Le Froid Absolu",
      description: "Les qubits doivent être maintenus à des températures extrêmes",
      details: "Proche du zéro absolu (-273°C) pour stabilité et supraconductivité - Plus froid que le vide intersidéral",
      couleur: "from-blue-50 to-cyan-50"
    },
    {
      titre: "La Décohérence (Le bruit)",
      description: "Les qubits sont extrêmement fragiles",
      details: "La moindre vibration, variation de température ou onde électromagnétique fait s'effondrer la superposition - Crée des erreurs de calcul",
      couleur: "from-orange-50 to-red-50"
    },
    {
      titre: "L'Apparence",
      description: "Complexité physique manifeste",
      details: "Les ordinateurs quantiques ressemblent à de grands lustres dorés (cryostats) remplis de câbles, pas à des puces en silicium classiques",
      couleur: "from-purple-50 to-pink-50"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* En-tête */}
      <div className="text-center mb-16">
        <div className="flex justify-center mb-6">
          <Atom className="h-16 w-16 text-blue-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Veille Technologique
        </h1>
        <h2 className="text-3xl text-blue-600 font-semibold mb-6">
          Comprendre l'Ordinateur Quantique
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Découvrez comment les ordinateurs quantiques révolutionnent le calcul en utilisant
          les lois de la mécanique quantique, et pourquoi cela change complètement notre approche
          des problèmes informatiques complexes.
        </p>
      </div>

      {/* Section: Concept de base */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          1. Le Concept de Base : Rupture avec le Classique
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">L'Ordinateur Classique</h3>
            <p className="text-gray-700 mb-4">
              Fonctionne avec des transistors qui laissent passer le courant (1) ou non (0).
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">•</span>
                <span className="text-gray-700"><strong>Traitement séquentiel</strong> : traite l'information morceau par morceau</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">•</span>
                <span className="text-gray-700"><strong>Logique binaire</strong> : 0 ou 1, jamais les deux</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">L'Ordinateur Quantique</h3>
            <p className="text-gray-700 mb-4">
              Utilise les lois de la mécanique quantique (physique de l'infiniment petit).
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-purple-600 font-bold mr-3">•</span>
                <span className="text-gray-700"><strong>Calcul différent</strong> : traite plusieurs états à la fois</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 font-bold mr-3">•</span>
                <span className="text-gray-700"><strong>Puissance exponentielle</strong> : la puissance double à chaque qubit ajouté</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Les 3 Piliers */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          2. Les 3 Piliers du Fonctionnement
        </h2>

        <div className="space-y-8">
          {pilliers.map((pilier, index) => {
            const IconComponent = pilier.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 flex items-center">
                  <IconComponent className="h-10 w-10 text-white mr-4" />
                  <div>
                    <h3 className="text-2xl font-bold text-white">{pilier.titre}</h3>
                    <p className="text-indigo-100">{pilier.description}</p>
                  </div>
                </div>
                <div className="p-8">
                  <ul className="space-y-3">
                    {pilier.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start text-gray-700">
                        <span className="text-blue-600 font-bold mr-3 mt-1">›</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Analogie du labyrinthe */}
      <div className="mb-16 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          3. Pourquoi est-ce une Révolution ? L'Analogie du Labyrinthe
        </h2>

        <p className="text-lg text-gray-700 mb-8 text-center">
          Imagine que tu cherches la sortie d'un labyrinthe géant :
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Ordinateur Classique</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-green-600 font-bold mr-3 text-xl">1</span>
                <span className="text-gray-700">Envoie un éclaireur</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 font-bold mr-3 text-xl">2</span>
                <span className="text-gray-700">Il teste un chemin, se trompe, revient</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 font-bold mr-3 text-xl">3</span>
                <span className="text-gray-700">Teste un autre chemin</span>
              </div>
              <div className="bg-amber-50 p-4 rounded border-l-4 border-amber-500">
                <p className="text-gray-700">Finit par trouver, mais ça peut être très long</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Ordinateur Quantique</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-blue-600 font-bold mr-3 text-xl">1</span>
                <span className="text-gray-700">Grâce à la superposition</span>
              </div>
              <div className="flex items-start">
                <span className="text-blue-600 font-bold mr-3 text-xl">2</span>
                <span className="text-gray-700">Teste TOUS les chemins du labyrinthe en même temps</span>
              </div>
              <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-500">
                <p className="text-gray-700"><strong>Trouve la sortie quasi-instantanément</strong></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cas d'usage concrets */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          4. À Quoi Ça Sert Concrètement ?
        </h2>

        <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-8">
          L'ordinateur quantique ne servira pas à aller sur Facebook ou regarder Netflix.
          Il est fait pour les calculs combinatoires massifs.
        </p>

        <div className="space-y-8">
          {useCases.map((useCase, index) => {
            const IconComponent = useCase.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 flex items-center">
                  <IconComponent className="h-10 w-10 text-white mr-4" />
                  <div>
                    <h3 className="text-2xl font-bold text-white">{useCase.titre}</h3>
                    <p className="text-blue-100">{useCase.description}</p>
                  </div>
                </div>
                <div className="p-8">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <AlertCircle className="h-5 w-5 text-orange-600 mr-2" />
                        Le Problème
                      </h4>
                      <p className="text-gray-700">{useCase.probleme}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <Zap className="h-5 w-5 text-blue-600 mr-2" />
                        La Solution
                      </h4>
                      <p className="text-gray-700">{useCase.solution}</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-3">Impact</h4>
                      <p className="text-gray-700">{useCase.impact}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Défis techniques */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          5. Les Défis Techniques : Pourquoi On N'en a Pas Chez Nous ?
        </h2>

        <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-8">
          Construire ces machines est un cauchemar d'ingénierie :
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {defis.map((defi, index) => (
            <div key={index} className={`bg-gradient-to-br ${defi.couleur} p-8 rounded-xl shadow-lg`}>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{defi.titre}</h3>
              <p className="text-gray-700 font-medium mb-4">{defi.description}</p>
              <div className="bg-white bg-opacity-60 p-4 rounded-lg">
                <p className="text-gray-700 text-sm">{defi.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Conclusion */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white text-center shadow-lg">
        <h2 className="text-3xl font-bold mb-4">La Révolution Quantique</h2>
        <p className="text-lg mb-6 leading-relaxed">
          L'informatique quantique représente un changement fondamental dans la façon dont nous calculons.
          Plutôt que d'être plus "rapide" au sens traditionnel, elle calcule <strong>différemment</strong>,
          en exploitant les propriétés étranges et fascinantes de la mécanique quantique.
        </p>
        <p className="text-blue-100 text-sm">
          Pour les professionnels IT comme les SISR, comprendre cette technologie est crucial,
          notamment pour la sécurité informatique et la préparation aux défis futurs.
        </p>
      </div>
    </div>
  );
}

export default Veille;