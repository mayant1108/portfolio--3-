import React, { useState, useEffect } from "react";
import { usePortfolio } from "../context/PortfolioContext";
import { FaSave, FaPlus, FaTrash, FaEdit } from "react-icons/fa";

const Admin = () => {
  const { data, loading, updateData } = usePortfolio();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    titles: [],
    about: "",
    email: "",
    phone: "",
    address: "",
    github: "",
    linkedin: "",
    services: [],
    skills: [],
    projects: [],
    education: [],
    experience: [],
    certifications: [],
    softskills: []
  });

  useEffect(() => {
    if (data) {
      setFormData({
        name: data.name || "",
        titles: data.titles || [],
        about: data.about || "",
        email: data.email || "",
        phone: data.phone?.toString() || "",
        address: data.address || "",
        github: data.github || "",
        linkedin: data.linkedin || "",
        services: data.services || [],
        skills: data.skills || [],
        projects: data.projects || [],
        education: data.education || [],
        experience: data.experience || [],
        certifications: data.certifications || [],
        softskills: data.softskills || []
      });
    }
  }, [data]);

  const handleChange = (e, field, index = null, subField = null) => {
    if (subField && index !== null) {
      const newArray = [...formData[field]];
      newArray[index] = { ...newArray[index], [subField]: e.target.value };
      setFormData({ ...formData, [field]: newArray });
    } else if (index !== null) {
      const newArray = [...formData[field]];
      newArray[index] = e.target.value;
      setFormData({ ...formData, [field]: newArray });
    } else {
      setFormData({ ...formData, [field]: e.target.value });
    }
  };

  const handleArrayAdd = (field, defaultValue) => {
    setFormData({ ...formData, [field]: [...formData[field], defaultValue] });
  };

  const handleArrayRemove = (field, index) => {
    const newArray = [...formData[field]];
    newArray.splice(index, 1);
    setFormData({ ...formData, [field]: newArray });
  };

  const handleProjectChange = (e, index, subField) => {
    const newProjects = [...formData.projects];
    newProjects[index] = { ...newProjects[index], [subField]: e.target.value };
    setFormData({ ...formData, projects: newProjects });
  };

  const handleProjectLinksChange = (e, index, linkIndex, linkField) => {
    const newProjects = [...formData.projects];
    const newLinks = [...(newProjects[index].links || [])];
    newLinks[linkIndex] = { ...newLinks[linkIndex], [linkField]: e.target.value };
    newProjects[index].links = newLinks;
    setFormData({ ...formData, projects: newProjects });
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      await updateData({
        ...formData,
        phone: parseInt(formData.phone) || 0
      });
      setMessage("✅ Data saved successfully!");
    } catch (error) {
      setMessage("❌ Error saving data!");
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Admin Panel - Portfolio Editor</h1>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            <FaSave /> {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-white rounded-lg shadow text-center font-semibold">
            {message}
          </div>
        )}

        {/* Basic Info Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange(e, "name")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange(e, "email")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">Phone</label>
              <input
                type="number"
                value={formData.phone}
                onChange={(e) => handleChange(e, "phone")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleChange(e, "address")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">GitHub</label>
              <input
                type="text"
                value={formData.github}
                onChange={(e) => handleChange(e, "github")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">LinkedIn</label>
              <input
                type="text"
                value={formData.linkedin}
                onChange={(e) => handleChange(e, "linkedin")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-semibold text-slate-600 mb-1">About</label>
            <textarea
              value={formData.about}
              onChange={(e) => handleChange(e, "about")}
              rows="4"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Titles Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Titles (Typewriter)</h2>
          {formData.titles.map((title, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={title}
                onChange={(e) => handleChange(e, "titles", index)}
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder={`Title ${index + 1}`}
              />
              <button
                onClick={() => handleArrayRemove("titles", index)}
                className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                <FaTrash />
              </button>
            </div>
          ))}
          <button
            onClick={() => handleArrayAdd("titles", "")}
            className="flex items-center gap-2 mt-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            <FaPlus /> Add Title
          </button>
        </div>

        {/* Services Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Services</h2>
          {formData.services.map((service, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={service}
                onChange={(e) => handleChange(e, "services", index)}
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder={`Service ${index + 1}`}
              />
              <button
                onClick={() => handleArrayRemove("services", index)}
                className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                <FaTrash />
              </button>
            </div>
          ))}
          <button
            onClick={() => handleArrayAdd("services", "")}
            className="flex items-center gap-2 mt-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            <FaPlus /> Add Service
          </button>
        </div>

        {/* Skills Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Skills</h2>
          {formData.skills.map((skill, index) => (
            <div key={index} className="border rounded-lg p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) => handleChange(e, "skills", index, "name")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 font-semibold"
                  placeholder="Category Name (e.g., Frontend)"
                />
                <button
                  onClick={() => handleArrayRemove("skills", index)}
                  className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  <FaTrash />
                </button>
              </div>
              <input
                type="text"
                value={skill.skill?.join(", ") || ""}
                onChange={(e) => handleChange(e, "skills", index, "skill")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Skills (comma separated, e.g., React, HTML, CSS)"
              />
            </div>
          ))}
          <button
            onClick={() => handleArrayAdd("skills", { name: "", skill: [] })}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            <FaPlus /> Add Skill Category
          </button>
        </div>

        {/* Projects Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Projects</h2>
          {formData.projects.map((project, index) => (
            <div key={index} className="border rounded-lg p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">Project {index + 1}</h3>
                <button
                  onClick={() => handleArrayRemove("projects", index)}
                  className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  <FaTrash />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  value={project.name}
                  onChange={(e) => handleProjectChange(e, index, "name")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Project Name"
                />
                <input
                  type="text"
                  value={project.desc}
                  onChange={(e) => handleProjectChange(e, index, "desc")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Description"
                />
              </div>
              <input
                type="text"
                value={project.tech?.join(", ") || ""}
                onChange={(e) => handleProjectChange(e, index, "tech")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 mb-3"
                placeholder="Technologies (comma separated)"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={project.links?.[0]?.name || ""}
                  onChange={(e) => handleProjectLinksChange(e, index, 0, "name")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Link Name (e.g., GitHub)"
                />
                <input
                  type="text"
                  value={project.links?.[0]?.url || ""}
                  onChange={(e) => handleProjectLinksChange(e, index, 0, "url")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Link URL"
                />
              </div>
            </div>
          ))}
          <button
            onClick={() => handleArrayAdd("projects", { name: "", desc: "", tech: [], links: [] })}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            <FaPlus /> Add Project
          </button>
        </div>

        {/* Education Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Education</h2>
          {formData.education.map((edu, index) => (
            <div key={index} className="border rounded-lg p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">Education {index + 1}</h3>
                <button
                  onClick={() => handleArrayRemove("education", index)}
                  className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  <FaTrash />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  value={edu.instutution}
                  onChange={(e) => handleChange(e, "education", index, "instutution")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Institution"
                />
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => handleChange(e, "education", index, "degree")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Degree"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="date"
                  value={edu.from?.split("T")[0] || ""}
                  onChange={(e) => handleChange(e, "education", index, "from")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="date"
                  value={edu.to?.split("T")[0] || ""}
                  onChange={(e) => handleChange(e, "education", index, "to")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  value={edu.cgpa}
                  onChange={(e) => handleChange(e, "education", index, "cgpa")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="CGPA"
                />
              </div>
            </div>
          ))}
          <button
            onClick={() => handleArrayAdd("education", { instutution: "", degree: "", from: "", to: "", cgpa: 0 })}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            <FaPlus /> Add Education
          </button>
        </div>

        {/* Experience Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Experience</h2>
          {formData.experience.map((exp, index) => (
            <div key={index} className="border rounded-lg p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">Experience {index + 1}</h3>
                <button
                  onClick={() => handleArrayRemove("experience", index)}
                  className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  <FaTrash />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  value={exp.title}
                  onChange={(e) => handleChange(e, "experience", index, "title")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Job Title"
                />
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => handleChange(e, "experience", index, "company")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Company"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input
                  type="date"
                  value={exp.from?.split("T")[0] || ""}
                  onChange={(e) => handleChange(e, "experience", index, "from")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="date"
                  value={exp.to?.split("T")[0] || ""}
                  onChange={(e) => handleChange(e, "experience", index, "to")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <input
                type="text"
                value={exp.details?.join(", ") || ""}
                onChange={(e) => handleChange(e, "experience", index, "details")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Details (comma separated)"
              />
            </div>
          ))}
          <button
            onClick={() => handleArrayAdd("experience", { title: "", company: "", from: "", to: "", details: [] })}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            <FaPlus /> Add Experience
          </button>
        </div>

        {/* Certifications Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Certifications</h2>
          {formData.certifications.map((cert, index) => (
            <div key={index} className="border rounded-lg p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">Certification {index + 1}</h3>
                <button
                  onClick={() => handleArrayRemove("certifications", index)}
                  className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  <FaTrash />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  value={cert.name}
                  onChange={(e) => handleChange(e, "certifications", index, "name")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Certificate Name"
                />
                <input
                  type="text"
                  value={cert.issuer}
                  onChange={(e) => handleChange(e, "certifications", index, "issuer")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Issuer"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="date"
                  value={cert.date?.split("T")[0] || ""}
                  onChange={(e) => handleChange(e, "certifications", index, "date")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={cert.link}
                  onChange={(e) => handleChange(e, "certifications", index, "link")}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Certificate Link"
                />
              </div>
            </div>
          ))}
          <button
            onClick={() => handleArrayAdd("certifications", { name: "", issuer: "", date: "", link: "" })}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            <FaPlus /> Add Certification
          </button>
        </div>

        {/* Soft Skills Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Soft Skills</h2>
          <input
            type="text"
            value={formData.softskills?.join(", ") || ""}
            onChange={(e) => setFormData({ ...formData, softskills: e.target.value.split(", ").filter(s => s) })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Soft Skills (comma separated)"
          />
        </div>
      </div>
    </div>
  );
};

export default Admin;
