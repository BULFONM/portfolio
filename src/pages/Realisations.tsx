import { ExternalLink } from 'lucide-react';

function Realisations() {
  const projets = [
    {
      titre: "Infrastructure Active Directory",
      description: "Mise en place d'une infrastructure complète sous Windows Server avec services AD DS, DNS et DHCP. Configuration des stratégies de groupe (GPO) et gestion des utilisateurs.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400",
      technologies: ["Windows Server", "Active Directory", "PowerShell", "GPO"],
      details: [
        "Configuration de contrôleurs de domaine",
        "Mise en place de sites AD et réplication",
        "Automatisation avec PowerShell",
        "Documentation technique complète"
      ],
      lienProjet: "https://exn-france.fr/marketing/divers/InfrastructureActiveDirectory.pdf",
      disponible: true
    },
    {
      titre: "Administration Linux",
      description: "Déploiement et administration d'une infrastructure Linux comprenant des serveurs web, des bases de données et des services de messagerie.",
      image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=400",
      technologies: ["Debian", "Apache", "MariaDB", "Postfix", "Shell Scripting"],
      details: [
        "Configuration de serveurs LAMP",
        "Mise en place de services de messagerie",
        "Automatisation avec scripts Shell",
        "Gestion des utilisateurs et permissions",
        "Monitoring système avec Prometheus"
      ],
      lienProjet: "https://exn-france.fr/marketing/divers/AdministrationLinux.pdf",
      disponible: true
    },
    {
      titre: "Conteneurisation avec Docker",
      description: "Mise en place d'une infrastructure de conteneurs pour le déploiement d'applications web et la gestion des microservices.",
      image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&q=80&w=400",
      technologies: ["Docker", "Docker Compose", "Linux", "Nginx", "Git"],
      details: [
        "Création de conteneurs personnalisés",
        "Orchestration avec Docker Compose",
        "Configuration de reverse proxy",
        "Pipeline CI/CD avec GitLab",
        "Gestion des volumes et réseaux"
      ],
      lienProjet: "https://exn-france.fr/marketing/divers/ConteneurisationavecDocker.pdf",
      disponible: true
    },
    {
      titre: "Supervision Réseau",
      description: "Déploiement d'une solution de supervision réseau avec Nagios pour le monitoring des équipements et services critiques de l'infrastructure.",
      image: "https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&q=80&w=400",
      technologies: ["Nagios", "SNMP", "Linux", "Shell Scripting"],
      details: [
        "Monitoring de plus de 50 équipements",
        "Alertes personnalisées par mail et SMS",
        "Tableaux de bord personnalisés",
        "Rapports hebdomadaires automatisés"
      ],
      lienProjet: "https://exn-france.fr/marketing/divers/SupervisionRéseau.pdf",
      disponible: true
    },
    {
      titre: "Sécurisation Infrastructure",
      description: "Mise en place d'un pare-feu pfSense et configuration des règles de sécurité. Implémentation d'une solution VPN pour l'accès à distance sécurisé.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=400",
      technologies: ["pfSense", "VPN", "IDS/IPS", "SSL"],
      details: [
        "Configuration de règles de filtrage",
        "Mise en place d'un VPN site-à-site",
        "Installation de Snort IDS",
        "Analyse des logs avec ELK Stack"
      ],
      lienProjet: "https://exn-france.fr/marketing/divers/SécurisationInfrastructure.pdf",
      disponible: true
    },
    {
      titre: "Plateforme de Ticketing",
      description: "Développement d'une plateforme de gestion de tickets pour le support informatique. Système de suivi des incidents et demandes avec attribution automatique et notifications.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=400",
      technologies: ["React", "Node.js", "MySQL", "Express", "WebSocket"],
      details: [
        "Interface intuitive pour la création de tickets",
        "Système de priorités et de catégories",
        "Notifications en temps réel",
        "Tableau de bord avec statistiques",
        "Gestion des SLA et escalade automatique"
      ],
      lienProjet: "https://exn-france.fr/marketing/divers/PlateformedeTicketing.pdf",
      disponible: true
    },
    {
      titre: "Serveur Transfert de Fichiers",
      description: "Mise en place d'une solution sécurisée de transfert de fichiers volumineux avec chiffrement, gestion des permissions et traçabilité complète des opérations.",
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=400",
      technologies: ["Linux", "SFTP", "OpenSSL", "Nginx", "Python"],
      details: [
        "Transferts sécurisés avec chiffrement SSL/TLS",
        "Gestion fine des droits d'accès",
        "Interface web pour le partage de fichiers",
        "Logs détaillés et audit des transferts",
        "Limitation de bande passante et quotas"
      ],
      lienProjet: "https://exn-france.fr/marketing/divers/ServeurTransfertdeFichiers.pdf",
      disponible: true
    },
    {
      titre: "Centralisation des Données",
      description: "Architecture de centralisation et synchronisation des données d'entreprise. Solution complète pour l'agrégation, la transformation et la mise à disposition des données métier.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400",
      technologies: ["PostgreSQL", "ETL", "API REST", "Redis", "Grafana"],
      details: [
        "Extraction et transformation de données multi-sources",
        "Base de données centralisée",
        "API REST pour l'accès aux données",
        "Cache distribué pour les performances",
        "Dashboards de visualisation en temps réel"
      ],
      lienProjet: "https://exn-france.fr/marketing/divers/CentralisationdesDonnées.pdf",
      disponible: true
    },
  ];

  const handleProjetClick = (projet) => {
    if (projet.disponible && projet.lienProjet !== "#") {
      window.open(projet.lienProjet, '_blank');
    } else {
      alert(`Le projet "${projet.titre}" est en cours de développement. La démonstration sera bientôt disponible !`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Mes Réalisations</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Découvrez mes projets réalisés dans le cadre de ma formation BTS SIO SISR
          et de mes expériences professionnelles.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projets.map((projet, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
            <img
              className="h-64 w-full object-cover"
              src={projet.image}
              alt={projet.titre}
            />
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">{projet.titre}</h3>
                {projet.disponible && (
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    Disponible
                  </span>
                )}
              </div>
              <p className="text-gray-600 mb-6">{projet.description}</p>
              
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Points clés :</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  {projet.details.map((detail, detailIndex) => (
                    <li key={detailIndex}>{detail}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {projet.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => handleProjetClick(projet)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                    projet.disponible 
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                      : 'bg-gray-300 text-gray-600 hover:bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  <ExternalLink className="h-4 w-4" />
                  {projet.disponible ? 'Voir le projet' : 'Bientôt disponible'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Section d'information */}
      <div className="mt-16 bg-indigo-50 rounded-xl p-8 text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Projets en Développement</h3>
        <p className="text-gray-600 max-w-3xl mx-auto mb-6">
          Plusieurs projets sont actuellement en cours de finalisation. Les démonstrations et le code source 
          seront progressivement mis en ligne. N'hésitez pas à me contacter pour plus d'informations sur 
          un projet spécifique.
        </p>
        <div className="flex justify-center gap-4">
          <a 
            href="mailto:mateo.bulfon@gmail.com" 
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Me Contacter
          </a>
          <a 
            href="https://www.linkedin.com/in/mat%C3%A9o-bulfon-9555031b9/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-50 transition"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}

export default Realisations;