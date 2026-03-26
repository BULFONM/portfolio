import { useState } from 'react';
import { Calendar, MapPin, Briefcase, GraduationCap, Award, Phone, Mail } from 'lucide-react';

function Apropos() {
  const experiences = [
    {
      titre: "STAGE IT INTERN",
      entreprise: "Exclusive Networks",
      periode: "Avril 2025 à juin 2025",
      type: "Stage",
      couleur: "bg-blue-500",
      missions: [
        "Installation de nouveaux postes",
        "Gestion de parc informatique", 
        "Installation switch, Firewall dans un Datacenter",
        "Masterisation"
      ]
    },
    {
      titre: "Technicien systèmes et réseaux",
      entreprise: "IPSSI SQY - Projet Pédagogique",
      periode: "Octobre 2024 à janvier 2025",
      type: "Projet",
      couleur: "bg-green-500",
      missions: [
        "Création d'une entreprise fictive de vente de produits dérivés d'une équipe Esport",
        "Utilisation d'IDE pour la création du Site Web",
        "Préparation de l'hébergement du site web via CloudFlare Pages"
      ]
    },
    {
      titre: "SERVICE COMMERCIAL",
      entreprise: "CABINET SGP",
      periode: "2022 à 2024",
      type: "Alternance",
      couleur: "bg-purple-500",
      missions: [
        "Accueil téléphonique des prospects & clients",
        "Gestion locative des biens (mise en ligne des annonces, traitement des dossiers, création des baux de location...)"
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Section Hero */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-2xl overflow-hidden mb-12">
        <div className="md:flex">
          <div className="md:flex-shrink-0">
            <img
              className="h-64 w-full object-cover md:w-64"
              src="https://exn-france.fr/marketing/divers/Photo.jpg.png"
              alt="Photo de profil"
            />
          </div>
          <div className="p-8 text-white">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">À Propos de Moi</h1>
                <div className="flex items-center mb-4">
                  <GraduationCap className="h-5 w-5 mr-2" />
                  <span className="text-lg">Étudiant BTS SIO SISR</span>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href="https://exn-france.fr/marketing/divers/BULFON-Mateo-cv (2).pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105 shadow-lg text-center"
                >
                  📄 Voir mon CV
                </a>
                <a
                  href="https://exn-france.fr/marketing/divers/TableauDeSynthese.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white bg-opacity-20 text-white border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:bg-opacity-30 transition transform hover:scale-105 shadow-lg text-center"
                >
                  📊 Tableau de Synthèse
                </a>
              </div>
            </div>

            <p className="text-lg mb-6 leading-relaxed">
              Passionné par les infrastructures réseau et la cybersécurité, je développe mes compétences 
              techniques à travers des projets concrets et des expériences professionnelles variées.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center bg-white bg-opacity-20 rounded-lg px-4 py-2">
                <MapPin className="h-4 w-4 mr-2" />
                <span>Versailles</span>
              </div>
              <div className="flex items-center bg-white bg-opacity-20 rounded-lg px-4 py-2">
                <Mail className="h-4 w-4 mr-2" />
                <span>mateo.bulfon@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Expériences */}
      <div id="parcours-professionnel" className="mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Mon Parcours Professionnel</h2>
          <p className="text-xl text-gray-600">Découvrez mes expériences et projets</p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden ${exp.titre === "Technicien systèmes et réseaux" ? "ring-2 ring-green-200" : ""}`}>
              <div className="md:flex">
                <div className={`${exp.couleur} md:w-2 w-full h-2 md:h-auto`}></div>
                <div className="flex-1 p-8">
                  <div className="md:flex md:items-start md:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-4">
                        <Briefcase className={`h-6 w-6 mr-3 text-gray-600`} />
                        <div>
                          <h3 className={`text-xl font-bold text-gray-900 ${exp.titre === "Technicien systèmes et réseaux" ? "text-green-700" : ""}`} id={exp.titre === "Technicien systèmes et réseaux" ? "technicien-systemes-reseaux" : ""}>
                            {exp.titre}
                          </h3>
                          <p className="text-lg text-gray-700 font-medium">{exp.entreprise}</p>
                        </div>
                      </div>

                      <div className="flex items-center mb-4">
                        <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                        <span className="text-gray-600">{exp.periode}</span>
                        <span className={`ml-4 px-3 py-1 rounded-full text-sm font-medium text-white ${exp.couleur}`}>
                          {exp.type}
                        </span>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-gray-900 mb-3">Missions principales :</h4>
                        <div className="grid gap-3">
                          {exp.missions.map((mission, missionIndex) => (
                            <div key={missionIndex} className="flex items-start">
                              <div className={`w-2 h-2 rounded-full ${exp.couleur} mt-2 mr-3 flex-shrink-0`}></div>
                              <p className="text-gray-600 leading-relaxed">{mission}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Apropos;