import React, { useEffect, useState } from "react";
import { Box, Button, TextField, Typography, CircularProgress, Snackbar,} from "@mui/material";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const Add = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isEdit = location.state && location.state.inputs;

  const [form, setForm] = useState({
    title: "",
    content: "",
    img_url: "",
  });

  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "" });

  useEffect(() => {
    if (isEdit && location.state?.inputs?._id) {
      const { title, content, img_url, _id } = location.state.inputs;
      setForm({ title, content, img_url, _id });
    } else if (isEdit) {
      navigate("/");
    }
  }, [isEdit, location, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.content || !form.img_url) {
      return setSnackbar({ open: true, message: "All fields are required." });
    }

    setLoading(true);

    const request = isEdit
      ? axios.put(`http://localhost:3001/update/${form._id}`, form)
      : axios.post("http://localhost:3001/add", form);

    request
      .then((res) => {
        setSnackbar({
          open: true,
          message: isEdit ? "Blog updated successfully" : "Blog added successfully",
        });
        setTimeout(() => navigate("/"), 1000);
      })
      .catch((err) => {
        console.error(err);
        setSnackbar({ open: true, message: "Error saving blog." });
      })
      .finally(() => setLoading(false));
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        {isEdit ? "Update Blog" : "Add Blog"}
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          margin="normal"
          label="Title"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <TextField
          fullWidth
          margin="normal"
          label="Content"
          name="content"
          value={form.content}
          onChange={handleChange}
          required
        />
        <TextField
          fullWidth
          margin="normal"
          label="Image URL"
          name="img_url"
          value={form.img_url}
          onChange={handleChange}
          required
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={loading}
          sx={{ mt: 2 }}
        >
          {loading ? <CircularProgress size={24} /> : isEdit ? "Update" : "Submit"}
        </Button>
      </form>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        message={snackbar.message}
      />
    </Box>
  );
};

export default Add;