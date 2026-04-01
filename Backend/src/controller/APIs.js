const { details } = require("../models/Schema");


const add = async (req, res) => {
    try {
        const { name, titles, address, email, phone, linkedin, github, about, services, skills, projects, education, experience, coding_profiles, certifications, softskills } = req.body;

        const newDetails = await details.create({
            name,
            titles,
            address,
            email,
            phone,
            linkedin,
            github,
            about,
            services,
            skills,
            projects,
            education,
            experience,
            coding_profiles,
            certifications,
            softskills
        });

        return res.status(201).json({ message: "Data added successfully", data: newDetails });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error adding data", error: error.message });
    }
}


const get = async (req, res) => {
    try {
        const allDetails = await details.find({});

        if (allDetails.length > 0) {
            return res.status(200).json({ message: "Data found", data: allDetails });
        }

        return res.status(404).json({ message: "No data found" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error getting data", error: error.message });
    }
}

const getOne = async (req, res) => {
    try {
        const singleDetail = await details.findOne().sort({ _id: -1 });

        if (singleDetail) {
            return res.status(200).json({ message: "Data found", data: singleDetail });
        }

        return res.status(404).json({ message: "No data found" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error getting data", error: error.message });
    }
}


const update = async (req, res) => {
    try {
        const { name, titles, address, email, phone, linkedin, github, about, services, skills, projects, education, experience, coding_profiles, certifications, softskills } = req.body;

        const updatedDetails = await details.findOneAndUpdate(
            {},
            {
                name,
                titles,
                address,
                email,
                phone,
                linkedin,
                github,
                about,
                services,
                skills,
                projects,
                education,
                experience,
                coding_profiles,
                certifications,
                softskills
            },
            { new: true, upsert: true }
        );

        return res.status(200).json({ message: "Data updated successfully", data: updatedDetails });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error updating data", error: error.message });
    }
}


const remove = async (req, res) => {
    try {
        const deletedDetails = await details.findOneAndDelete().sort({ _id: -1 });

        if (deletedDetails) {
            return res.status(200).json({ message: "Data deleted successfully", data: deletedDetails });
        }

        return res.status(404).json({ message: "No data found to delete" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error deleting data", error: error.message });
    }
}

module.exports = { add, get, getOne, update, remove };
