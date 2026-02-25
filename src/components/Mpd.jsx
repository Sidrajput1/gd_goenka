import { ExternalLink } from 'lucide-react'
import React from 'react'
//import building_certificate from '../assets/docs/building_certificate.pdf';
import building_certificate from '../docs/building_certificate.pdf';
import NOC from '../docs/NOC.pdf';
import RTE from '../docs/RTE.pdf';
import sanitation from '../docs/sanitation.pdf';
//import ACE from '../docs/ACE.pdf';
import water from '../docs/water.pdf';
import self from  '../docs/self.pdf';
import Land_certificate from '../docs/Land_certificate.pdf';
import society from '../docs/society.pdf';
import fire2 from '../docs/fire2.pdf';
 import fee from '../docs/fee.pdf';
//import fire_merge from '../docs/fire_merge.pdf';
 import pta from '../docs/pta.pdf';
 import smc from '../docs/smc.pdf';
// import annualcalender from '../docs/annualcalender.pdf';
import Mandatory_Disclosure_Details_SARAS_6 from '../docs/Mandatory_Disclosure_Details_SARAS_6.0.pdf'
import annualcalender from '../docs/annualcalender.pdf'
import buildingcertificate_new from '../docs/buildingcertificate_new.pdf';
function Mpd() {
//     const documents = [
//     "Society",
//   "NOC",
//   "RTE",
//   "Land Certificate",
//   "Building Certificate",
//   "Fire Certificate",
//   "Sanitation Certificate",
//   "Water Sample Report",
//   "Self Certification",
//   "Fee",
//   "Parents Teacher Association (PTA)",
//   "School Management Committee (SMC)",
//     ]
const documents = [
    {name:"Society",url:society},
    {name:"NOC",url:NOC},
    {name:"RTE",url:RTE},
    {name:"Land Certificate",url:Land_certificate},
    {name:"Building Certificate",url:buildingcertificate_new},
    {name:"Fire Certificate",url:fire2},
    {name:"Sanitation Certificate",url:sanitation},
    {name:"Water Sample Certificate",url:water},
    {name:"Self Certification",url:self},
    {name:"Fee",url: fee},
    {name:"Parents Teacher Association",url: pta},
    {name:'School Management Committee',url: smc},
    {name:'Annual calender',url:annualcalender},
    {name:'Mandatory Disclosure Details SARAS 6.0',url:Mandatory_Disclosure_Details_SARAS_6}
    // {name:'',url:''},
]
  return (
     <section id='mandatory-public-disclosure' className="py-20 px-4 bg-gradient-to-br from-white to-blue-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-left">
          Mandatory Public Disclosure
        </h2>

        {/* Document Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {documents.map((doc, idx) => (
            <div
              key={idx}
              className="group relative bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition duration-300"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4 group-hover:text-teal-600 transition">
                {doc.name}
              </h3>
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm text-blue-600 font-medium hover:underline transition"
              >
                Click Here <ExternalLink className="w-4 h-4 ml-1" />
              </a>

              {/* Optional background hover glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-transparent opacity-0 group-hover:opacity-10 rounded-2xl transition duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Mpd