const Case = require("../models/caseModel");

// Create a new Case
exports.createCase = async (req, res) => {
  try {
    const { customer, assignedTo, priority, status } = req.body;

    const newCase = await Case.create({
      customer,
      assignedTo,
      priority,
      status
    });

    res.status(201).json({
      message: "Case created successfully",
      case: newCase
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all Cases
exports.getAllCases = async (req, res) => {
  try {
    const cases = await Case.find()
      .populate("customer", "name email")
      .populate("assignedTo", "username role");

    res.json(cases);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Case by ID
exports.getCaseById = async (req, res) => {
  try {
    const singleCase = await Case.findById(req.params.id)
      .populate("customer", "name email")
      .populate("assignedTo", "username role");

    if (!singleCase) {
      return res.status(404).json({ message: "Case not found" });
    }

    res.json(singleCase);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Case
exports.updateCase = async (req, res) => {
  try {
    const updatedCase = await Case.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedCase) {
      return res.status(404).json({ message: "Case not found" });
    }

    res.json({
      message: "Case updated successfully",
      case: updatedCase
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Case
exports.deleteCase = async (req, res) => {
  try {
    const deletedCase = await Case.findByIdAndDelete(req.params.id);

    if (!deletedCase) {
      return res.status(404).json({ message: "Case not found" });
    }

    res.json({ message: "Case deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
