const mongoose = require('mongoose')

const fields = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        default: ""
    },
    titles: {
        type: [String],
        required: true,
        default: []
    },
    about: {
        type: String,
        required: false,
        default: ""
    },
    email: {
        type: String,
        required: false,
        default: ""
    },
    phone: {
        type: Number,
        required: false,
        default: null
    },
    address: {
        type: String,
        required: false,
        default: ""
    },
    github: {
        type: String,
        required: false,
        default: ""
    },
    linkedin: {
        type: String,
        required: false,
        default: ""
    },
    services: {
        type: [String],
        required: false,
        default: []
    },
    skills: {
        type: [
            {
                name: { type: String, required: false, default: "" },
                skill: { type: [String], required: false, default: [] }
            }
        ],
        required: false,
        default: []
    },
    projects: {
        type: [
            {
                name: { type: String, required: false, default: "" },
                desc: { type: String, required: false, default: "" },
                tech: { type: [String], required: false, default: [] },
                features: { type: [String], required: false, default: [] },
                links: {
                    type: [
                        {
                            name: { type: String, required: false, default: "" },
                            url: { type: String, required: false, default: "" }
                        }
                    ],
                    required: false,
                    default: []
                }
            }
        ],
        required: false,
        default: []
    },
    education: {
        type: [
            {
                institution: { type: String, required: false, default: "" },
                degree: { type: String, required: false, default: "" },
                from: { type: Date, required: false },
                to: { type: Date, required: false },
                cgpa: { type: Number, required: false, default: 0 }
            }
        ],
        required: false,
        default: []
    },
    experience: {
        type: [
            {
                title: { type: String, required: false, default: "" },
                company: { type: String, required: false, default: "" },
                from: { type: Date, required: false },
                to: { type: Date, required: false },
                details: { type: [String], required: false, default: [] }
            }
        ],
        required: false,
        default: []
    },
    coding_profiles: {
        type: [
            {
                name: { type: String, required: false, default: "" },
                url: { type: String, required: false, default: "" },
                achievements: { type: [String], required: false, default: [] }
            }
        ],
        required: false,
        default: []
    },
    certifications: {
        type: [
            {
                name: { type: String, required: false, default: "" },
                issuer: { type: String, required: false, default: "" },
                date: { type: Date, required: false },
                link: { type: String, required: false, default: "" }
            }
        ],
        required: false,
        default: []
    },
    softskills: {
        type: [String],
        required: false,
        default: []
    }
})

const details = mongoose.model("details", fields)

module.exports = { details }