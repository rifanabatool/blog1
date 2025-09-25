import React, { useEffect, useState } from 'react';
import {Box, Button, Card, CardActions, CardContent, CardMedia, Grid, Typography, CircularProgress,} from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3001/get")
      .then((res) => setBlogs(res.data))
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  const deleteBlog = (id) => {
    axios.delete(`http://localhost:3001/delete/${id}`)
      .then((res) => {
        alert(res.data.message);
        setBlogs(prev => prev.filter(blog => blog._id !== id));
      })
      .catch((err) => {
        console.error("Delete error:", err);
        alert("Failed to delete blog.");
      });
  };

  const updateBlog = (inputs) => {
    navigate("/add", { state: { inputs } });
  };

  if (loading) return <Typography align="center"><CircularProgress /></Typography>;

  return (
    <Box sx={{ p: 4, maxWidth: "1200px", mx: "auto" }}>
      <Box sx={{ textAlign: "right", mb: 2 }}>
      </Box>
      <Grid container spacing={2}>
        {blogs.map((inputs) => (
          <Grid item xs={12} md={4} sm={6} key={inputs._id}>
            <Card sx={{ maxWidth: 400 }}>
              <CardMedia
                sx={{ height: 200 }}
                image={inputs.img_url || "https://via.placeholder.com/300x250.png?text=No+Image"}
                title={inputs.title}
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div" noWrap>
                  {inputs.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
                  {inputs.content}
                </Typography>
              </CardContent>
              <CardActions>
                <Button variant='contained' color="secondary" onClick={() => deleteBlog(inputs._id)}>Delete</Button>
                <Button  variant='contained' color="secondary" onClick={() => updateBlog(inputs)}>Update</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;