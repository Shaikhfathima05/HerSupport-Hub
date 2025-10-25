import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Globe, Heart, Users, Award, ChevronDown, ExternalLink, Filter } from 'lucide-react';

interface NGO {
  id: number;
  name: string;
  description: string;
  location: string;
  phone: string;
  email: string;
  website: string;
  impact: string;
  focus: string[];
  achievements: string[];
  services: string[];
  category: string;
  subCategory: string;
  region: string;
}

interface Filter {
  category: string;
  subCategory: string;
  region: string;
}

const categories = {
  "Mental Health Support": ["Counseling", "Crisis Intervention", "Rehabilitation"],
  "Advocacy": ["Rights", "Policy Change", "Public Awareness"],
  "Education": ["Mental Health Training", "Professional Development", "Research"],
  "Community Support": ["Support Groups", "Outreach Programs", "Family Support"],
  "Wellness": ["Holistic Care", "Prevention Programs", "Self-Help"],
  "Career Development": ["Job Support", "Skill Training", "Workplace Mental Health"]
};

const regions = [
  "North India",
  "South India",
  "East India",
  "West India",
  "Central India",
  "Pan India"
];

const ngos: NGO[] = [
  {
    id: 1,
    name: "The Banyan",
    description: "Pioneer in mental health care for homeless women with mental illness since 1993.",
    location: "Chennai, Tamil Nadu",
    phone: "+91 44-2626 3111",
    email: "contact@thebanyan.org",
    website: "https://thebanyan.org",
    impact: "Supported over 10,000 women in mental health recovery",
    focus: ["Mental Health Support", "Rehabilitation"],
    category: "Mental Health Support",
    subCategory: "Rehabilitation",
    region: "South India",
    achievements: [
      "Multiple mental health centers across India",
      "National Award for Empowerment of Persons with Disabilities",
      "WHO Collaborating Center"
    ],
    services: [
      "Emergency Care and Recovery",
      "Community Mental Health",
      "Rehabilitation Services",
      "Research and Advocacy"
    ]
  },
  {
    id: 2,
    name: "Sangath",
    description: "Research-driven mental health organization focusing on innovative care delivery.",
    location: "Goa",
    phone: "+91 832-2904-755",
    email: "info@sangath.in",
    website: "https://sangath.in",
    impact: "Reached 100,000+ through mental health programs",
    focus: ["Research", "Mental Health", "Community Care"],
    category: "Education",
    subCategory: "Research",
    region: "West India",
    achievements: [
      "WHO Collaborating Centre for Research",
      "MacArthur Foundation Award",
      "Leading mental health research publications"
    ],
    services: [
      "Mental Health Research",
      "Community Programs",
      "Professional Training",
      "Child Development Services"
    ]
  },
  {
    id: 3,
    name: "AASRA",
    description: "24/7 crisis intervention and suicide prevention helpline.",
    location: "Mumbai, Maharashtra",
    phone: "+91 9820466726",
    email: "aasrahelpline@yahoo.com",
    website: "http://www.aasra.info",
    impact: "Handled 200,000+ crisis calls",
    focus: ["Crisis Support", "Mental Health"],
    category: "Mental Health Support",
    subCategory: "Crisis Intervention",
    region: "West India",
    achievements: [
      "24/7 Crisis Support Network",
      "Trained Mental Health Volunteers",
      "Pan-India Helpline Service"
    ],
    services: [
      "Crisis Helpline",
      "Suicide Prevention",
      "Mental Health Support",
      "Volunteer Training"
    ]
  },
  {
    id: 4,
    name: "Manas Foundation",
    description: "Holistic mental healthcare and community development organization.",
    location: "New Delhi",
    phone: "+91 11-4107-9917",
    email: "contact@manas.org.in",
    website: "https://manas.org.in",
    impact: "50,000+ individuals supported",
    focus: ["Community Support", "Mental Health"],
    category: "Community Support",
    subCategory: "Support Groups",
    region: "North India",
    achievements: [
      "Delhi Government Partnership",
      "Community Mental Health Model",
      "Gender Sensitization Programs"
    ],
    services: [
      "Community Mental Health",
      "Gender Programs",
      "School Mental Health",
      "Transport Sector Programs"
    ]
  }
];

const NGOs = () => {
  const [selectedNGO, setSelectedNGO] = useState<NGO | null>(null);
  const [filters, setFilters] = useState<Filter>({
    category: "",
    subCategory: "",
    region: ""
  });

  const filteredNGOs = ngos.filter(ngo => {
    return (!filters.category || ngo.category === filters.category) &&
           (!filters.subCategory || ngo.subCategory === filters.subCategory) &&
           (!filters.region || ngo.region === filters.region);
  });

  const handleNGOClick = (ngo: NGO) => {
    setSelectedNGO(selectedNGO?.id === ngo.id ? null : ngo);
  };

  const resetFilters = () => {
    setFilters({
      category: "",
      subCategory: "",
      region: ""
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
            Mental Health NGOs
          </h1>
          <p className="text-lg text-gray-600">
            Connect with organizations dedicated to women's mental health support in India
          </p>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center">
              <Filter className="w-5 h-5 mr-2 text-purple-600" />
              Filter NGOs
            </h2>
            <button
              onClick={resetFilters}
              className="text-sm text-purple-600 hover:text-purple-700"
            >
              Reset Filters
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value, subCategory: "" })}
              className="form-select rounded-lg border-gray-300 focus:border-purple-500 focus:ring-purple-500"
            >
              <option value="">All Categories</option>
              {Object.keys(categories).map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={filters.subCategory}
              onChange={(e) => setFilters({ ...filters, subCategory: e.target.value })}
              className="form-select rounded-lg border-gray-300 focus:border-purple-500 focus:ring-purple-500"
              disabled={!filters.category}
            >
              <option value="">All Sub-categories</option>
              {filters.category &&
                categories[filters.category as keyof typeof categories].map((subCategory) => (
                  <option key={subCategory} value={subCategory}>
                    {subCategory}
                  </option>
                ))}
            </select>

            <select
              value={filters.region}
              onChange={(e) => setFilters({ ...filters, region: e.target.value })}
              className="form-select rounded-lg border-gray-300 focus:border-purple-500 focus:ring-purple-500"
            >
              <option value="">All Regions</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* NGOs Grid */}
        <div className="grid gap-6">
          {filteredNGOs.map((ngo) => (
            <motion.div
              key={ngo.id}
              layout
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <button
                onClick={() => handleNGOClick(ngo)}
                className="w-full p-6 text-left focus:outline-none"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-purple-600">
                      {ngo.name}
                    </h3>
                    <p className="text-gray-600 mt-2">{ngo.description}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {ngo.focus.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                      selectedNGO?.id === ngo.id ? 'transform rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence>
                {selectedNGO?.id === ngo.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t px-6 py-4"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Contact Information</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center text-gray-600">
                            <MapPin className="w-4 h-4 mr-2 text-purple-600" />
                            {ngo.location}
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Phone className="w-4 h-4 mr-2 text-purple-600" />
                            {ngo.phone}
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Mail className="w-4 h-4 mr-2 text-purple-600" />
                            {ngo.email}
                          </div>
                          <a
                            href={ngo.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-purple-600 hover:text-purple-700"
                          >
                            <Globe className="w-4 h-4 mr-2" />
                            Visit Website
                            <ExternalLink className="w-3 h-3 ml-1" />
                          </a>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Services</h4>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                          {ngo.services.map((service, index) => (
                            <li key={index}>{service}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t">
                      <h4 className="font-semibold text-gray-900 mb-3">Achievements</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                        {ngo.achievements.map((achievement, index) => (
                          <li key={index}>{achievement}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 pt-4 border-t flex items-center text-purple-600">
                      <Award className="w-5 h-5 mr-2" />
                      <span className="font-medium">{ngo.impact}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Get Involved Section */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold flex items-center text-gray-900">
              <Heart className="w-6 h-6 mr-2 text-purple-600" />
              Get Involved
            </h2>
          </div>
          <div className="prose max-w-none text-gray-600">
            <p className="lead">
              Make a difference in women's mental health. Here's how you can contribute:
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-purple-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-purple-700 mb-2">Volunteer</h3>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Share your skills and time</li>
                  <li>Join awareness campaigns</li>
                  <li>Participate in community events</li>
                </ul>
              </div>
              <div className="bg-pink-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-pink-700 mb-2">Support</h3>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Donate to mental health programs</li>
                  <li>Spread awareness</li>
                  <li>Share success stories</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 text-center">
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
                Contact Us to Get Involved
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NGOs;
