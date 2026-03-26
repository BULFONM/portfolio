import { Terminal, Server, Shield, Laptop, Code, Network } from 'lucide-react';

function Accueil() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Portfolio BTS SIO SISR
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto" >
          Je suis Matéo Bulfon et je suis passionné par les infrastructures réseau et la sécurité informatique.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300">
            <Terminal className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-4">Administration Système</h3>
            <p className="text-gray-600 mb-4">
              Gestion et maintenance des systèmes d'exploitation Windows Server et Linux
            </p>
            <ul className="text-gray-500 text-sm space-y-2">
              <li>• Active Directory & GPO</li>
              <li>• Services DHCP & DNS</li>
              <li>• Virtualisation (VMware, Hyper-V)</li>
            </ul>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300">
            <Server className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-4">Infrastructure Réseau</h3>
            <p className="text-gray-600 mb-4">
              Configuration et maintenance des équipements réseau et services
            </p>
            <ul className="text-gray-500 text-sm space-y-2">
              <li>• Routage & Switching</li>
              <li>• VLANs & Trunking</li>
              <li>• QoS & Monitoring</li>
            </ul>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300">
            <Shield className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-4">Sécurité</h3>
            <p className="text-gray-600 mb-4">
              Mise en place de solutions de sécurité et supervision réseau
            </p>
            <ul className="text-gray-500 text-sm space-y-2">
              <li>• Pare-feu & VPN</li>
              <li>• IDS/IPS</li>
              <li>• Analyse de logs</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300">
            <Laptop className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-4">Support Technique</h3>
            <p className="text-gray-600 mb-4">
              Assistance et dépannage des systèmes informatiques
            </p>
            <ul className="text-gray-500 text-sm space-y-2">
              <li>• Maintenance préventive</li>
              <li>• Résolution d'incidents</li>
              <li>• Documentation technique</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300">
            <Code className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-4">Scripting</h3>
            <p className="text-gray-600 mb-4">
              Automatisation et développement de scripts
            </p>
            <ul className="text-gray-500 text-sm space-y-2">
              <li>• PowerShell</li>
              <li>• Bash</li>
              <li>• Python</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300">
            <Network className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-4">Supervision</h3>
            <p className="text-gray-600 mb-4">
              Monitoring et analyse des performances
            </p>
            <ul className="text-gray-500 text-sm space-y-2">
              <li>• Nagios/Centreon</li>
              <li>• PRTG</li>
              <li>• Zabbix</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 bg-indigo-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Objectifs Professionnels</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            En tant qu'étudiant en BTS SIO SISR, mon objectif est de devenir un expert en infrastructure système et réseau.
            Je souhaite participer à des projets innovants et relever les défis techniques du monde informatique moderne.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Accueil;