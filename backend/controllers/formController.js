import Form from "../models/Form.js";

// ✅ Create form
export const createForm = async (req, res) => {
  try {
    const { name, dateOfBirth, place, phoneNumber, emailId } = req.body;

    const newForm = new Form({
      name,
      dateOfBirth,
      place,
      phoneNumber,
      emailId,
      photo: req.files?.photo?.[0]?.path || "",
      aadhaarImage: req.files?.aadhaarImage?.[0]?.path || "",
      panImage: req.files?.panImage?.[0]?.path || "",
      createdBy: req.user?._id, // assuming auth middleware
    });

    await newForm.save();
    res.status(201).json({ message: "Form created successfully", newForm });
  } catch (error) {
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
