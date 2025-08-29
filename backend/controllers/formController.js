import Form from "../models/Form.js";

// ✅ Create form
// In your createForm controller
export const createForm = async (req, res) => {
  try {
    const { name, dateOfBirth, place, phoneNumber, emailId } = req.body;

    // Validate email is provided
    if (!emailId) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Check if email already exists
    const existingForm = await Form.findOne({ emailId });
    if (existingForm) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const newForm = new Form({
      name,
      dateOfBirth,
      place,
      phoneNumber,
      emailId,
      photo: req.files?.photo?.[0]?.path || "",
      aadhaarImage: req.files?.aadhaarImage?.[0]?.path || "",
      panImage: req.files?.panImage?.[0]?.path || "",
      createdBy: req.user?._id,
    });

    await newForm.save();
    res.status(201).json({ message: "Form created successfully", newForm });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get all forms
export const getForms = async (req, res) => {
  try {
    const forms = await Form.find().populate("createdBy", "username email");
    res.json(forms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get single form
export const getFormById = async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({ message: "Form not found" });
    res.json(form);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update form
export const updateForm = async (req, res) => {
  try {
    const form = await Form.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!form) return res.status(404).json({ message: "Form not found" });
    res.json(form);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete form
export const deleteForm = async (req, res) => {
  try {
    const form = await Form.findByIdAndDelete(req.params.id);
    if (!form) return res.status(404).json({ message: "Form not found" });
    res.json({ message: "Form deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
