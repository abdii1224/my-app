"use client";

import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Box,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CakeIcon from "@mui/icons-material/Cake";
import app from "next/app";

export default function Page() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [showWish, setShowWish] = useState(false);

  const handleGenerate = () => {
    if (name.trim() !== "") {
      setShowWish(true);
  import { ContainerOwnProps } from "@mui/material/Container";

const handleGenerate = () => {
  // your logic here
}; my app
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      {!showWish ? (
        <Card
          sx={{
            borderRadius: 4,
            boxShadow: 6,
            p: 2,
          }}
        >
          <CardContent>
            <Typography
              variant="h4"
              textAlign="center"
              gutterBottom
              sx={{ fontWeight: "bold" }}
            >
              🎉 Birthday Wish Generator 🎉
            </Typography>

            <TextField
              fullWidth
              label="Your Girlfriend's Name"
              variant="outlined"
              margin="normal"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <TextField
              fullWidth
              label="Special Message (Optional)"
              variant="outlined"
              margin="normal"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <Button
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              sx={{ mt: 2, borderRadius: 3 }}
              onClick={handleGenerate}
            >
              Generate Birthday Wish 💖
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card
          sx={{
            borderRadius: 5,
            boxShadow: 10,
            background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
            color: "#4a0033",
            animation: "fadeIn 1.5s ease-in-out",
          }}
        >
          <CardContent>
            <Box textAlign="center">
              <CakeIcon sx={{ fontSize: 60 }} />
              <Typography
                variant="h3"
                sx={{ fontWeight: "bold", mt: 2 }}
              >
                Happy Birthday {name}! 🎂
              </Typography>

              <Typography
                variant="h6"
                sx={{ mt: 3, lineHeight: 1.8 }}
              >
                Today is not just your birthday,  
                it’s a celebration of the most beautiful soul in my life.  
                You make my world brighter, my heart warmer,  
                and my life more meaningful every single day.
              </Typography>

              {message && (
                <Typography
                  variant="h6"
                  sx={{ mt: 3, fontStyle: "italic" }}
                >
                  “{message}”
                </Typography>
              )}

              <Typography variant="h6" sx={{ mt: 3 }}>
                I’m so grateful for you, and I can’t wait  
                to create many more memories together. 💕
              </Typography>

              <FavoriteIcon sx={{ fontSize: 50, mt: 3 }} />
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Animation */}
      <style jsx global>{
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            "opacity" 
            "transform"<div className=""></div>
  

import Image from "next/image";

export default function Page() {
  return (<div></div>
    <div className="flex min-h-screen items-center justify-center bg-zinc-50">
      <main className="flex flex-col items-center gap-6">
        <Image
          "src"="/next.svg"
          "alt"="Next.js logo"div
          width={100}
          height={20}
          priority
        />

        <h1 className="text-3xl font-semibold">
          Programming biyya jalqaba barchan jira
        </h1>

        <p className="text-lg text-zinc-600">
          Githubtiin commit godhe abdii app
        </p>
      </main>
    </div>
  );
}