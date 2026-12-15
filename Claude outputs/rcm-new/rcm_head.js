import React, { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Plus,
  Minus,
  Clock,
  GraduationCap,
  CheckCircle2,
  Award,
  Users,
  Briefcase,
  MapPin,
  FileCheck2,
  TrendingUp,
  Laptop,
  PhoneCall,
  ShieldCheck,
  BookOpen,
  Sunrise,
  Sunset,
  CalendarDays,
  Check,
  BadgeCheck,
  MessageCircle,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PopupContext } from "../context/PopupContext";
import { mediaUrl } from "../config/media";
import rcmWorkflowImg from "../images/rcm/rcm-workflow.jpg";
import rcmTrainingImg from "../images/rcm/rcm-training.jpg";
import rcmCareerImg from "../images/rcm/rcm-career.jpg";
import rcmTrainerImg from "../images/rcm/rcm-trainer.jpg";
import "./RCM.css";

