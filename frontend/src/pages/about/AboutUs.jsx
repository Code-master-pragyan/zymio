import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ChefHat,
  Heart,
  Users,
  Globe,
  Sparkles,
  BookOpen,
  Shield,
  ArrowRight,
  Star,
  MessageCircle,
  Utensils,
  Leaf,
} from "lucide-react";
import { cn } from "../../utils/cn";

const stats = [
  { value: "50K+", label: "Recipes Shared", icon: BookOpen },
  { value: "120K+", label: "Active Chefs", icon: Users },
  { value: "80+", label: "Countries", icon: Globe },
  { value: "4.9", label: "App Rating", icon: Star },
];

const values = [
  {
    icon: Heart,
    title: "Passion for Food",
    description:
      "Every recipe shared on Zymio comes from the heart. We believe cooking is an act of love.",
    color: "text-rose-500",
    bg: "bg-rose-50",
    border: "border-rose-100",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "We're building the most inclusive food community where everyone's culinary voice matters.",
    color: "text-blue-500",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "From vegan to zero-waste cooking, we promote recipes that are kind to our planet.",
    color: "text-emerald-500",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description:
      "AI-powered recommendations, smart meal planning, and cooking guides that adapt to you.",
    color: "text-violet-500",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
];

const team = [
  {
    name: "Ananya Gupta",
    role: "Founder & CEO",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80",
    quote: "Food connects us all. Zymio is how we share that connection.",
  },
  {
    name: "Raj Patel",
    role: "Head of Product",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
    quote: "Designing the future of how people discover and cook food.",
  },
  {
    name: "Sara Chen",
    role: "Lead Engineer",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80",
    quote: "Building technology that makes cooking smarter and more fun.",
  },
  {
    name: "Liam Torres",
    role: "Head Chef & Content",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
    quote: "Every recipe tells a story. We help you tell yours.",
  },
];

export function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg-base">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-orange-100/40" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 mb-6">
            <ChefHat className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              About Zymio
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-primary tracking-tight leading-tight mb-6">
            Where Every Recipe{" "}
            <br className="hidden sm:block" />
            Tells a{" "}
            <span className="bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">
              Story
            </span>
          </h1>

          <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed mb-10">
            Zymio is more than a recipe platform — it's a global community of
            food lovers, home chefs, and culinary innovators united by the joy
            of cooking and sharing meals.
          </p>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => navigate("/recipes")}
              className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-7 py-3 text-sm font-semibold hover:bg-primary-hover shadow-lg shadow-primary/25 transition-all cursor-pointer hover:shadow-xl hover:scale-105"
            >
              Explore Recipes
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => navigate("/register")}
              className="inline-flex items-center gap-2 rounded-full bg-white text-text-primary border border-border px-7 py-3 text-sm font-semibold hover:bg-gray-50 shadow-sm transition-all cursor-pointer"
            >
              Join Community
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative mt-4 mb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-border p-6 text-center hover:shadow-lg hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-text-primary">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-text-secondary mt-1 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image Collage */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-3">
                  <img
                    src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=400&h=500&q=80"
                    alt="Cooking together"
                    className="rounded-2xl object-cover w-full h-48 sm:h-60"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=400&h=300&q=80"
                    alt="Fresh ingredients"
                    className="rounded-2xl object-cover w-full h-32 sm:h-40"
                  />
                </div>
                <div className="space-y-3 mt-6">
                  <img
                    src="https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=400&h=300&q=80"
                    alt="Plating food"
                    className="rounded-2xl object-cover w-full h-32 sm:h-40"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=400&h=500&q=80"
                    alt="Sharing meals"
                    className="rounded-2xl object-cover w-full h-48 sm:h-60"
                  />
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-2xl border border-border shadow-xl px-5 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <Utensils className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-text-primary">
                    Est. 2026
                  </p>
                  <p className="text-[11px] text-text-secondary">
                    Made with ❤️ for food lovers
                  </p>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 mb-4">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  Our Mission
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-6 leading-tight">
                Democratizing the{" "}
                <span className="text-primary">Joy of Cooking</span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
                <p>
                  We started Zymio with a simple belief:{" "}
                  <strong className="text-text-primary">
                    great food should be accessible to everyone.
                  </strong>{" "}
                  Whether you're a Michelin-trained chef or someone who just
                  burned toast, there's a place for you here.
                </p>
                <p>
                  Our platform combines the warmth of a social community with
                  the precision of a professional cookbook. Share your family
                  recipes, discover dishes from 80+ countries, and connect
                  with people who share your passion for food.
                </p>
                <p>
                  With AI-powered features like smart ingredient substitution,
                  dietary adaptations, and personalized meal planning, Zymio
                  isn't just keeping up with the future — it's cooking it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="mb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-3">
              What We Stand For
            </h2>
            <p className="text-sm sm:text-base text-text-secondary max-w-lg mx-auto">
              The principles that guide every feature we build and every
              community we nurture.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((val, i) => (
              <div
                key={i}
                className={cn(
                  "rounded-2xl border p-6 bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group",
                  val.border
                )}
              >
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform",
                    val.bg
                  )}
                >
                  <val.icon className={cn("h-6 w-6", val.color)} />
                </div>
                <h3 className="text-base font-bold text-text-primary mb-2">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="mb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-3">
              Meet the Team
            </h2>
            <p className="text-sm sm:text-base text-text-secondary max-w-lg mx-auto">
              The food-obsessed humans behind Zymio who are on a mission to
              make every kitchen a happy one.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-border p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover ring-3 ring-primary/15 group-hover:ring-primary/30 transition-all"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <Sparkles className="h-3 w-3 text-white" />
                  </div>
                </div>
                <h3 className="text-sm font-bold text-text-primary">
                  {member.name}
                </h3>
                <p className="text-[11px] text-primary font-semibold uppercase tracking-wider mt-0.5 mb-3">
                  {member.role}
                </p>
                <div className="bg-bg-base rounded-xl p-3">
                  <MessageCircle className="h-3 w-3 text-text-secondary/40 mb-1 mx-auto" />
                  <p className="text-[11px] text-text-secondary italic leading-relaxed">
                    "{member.quote}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mb-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-orange-500 p-10 sm:p-14 text-center">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
                <ChefHat className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4">
                Ready to Start Cooking?
              </h2>
              <p className="text-sm sm:text-base text-white/80 max-w-lg mx-auto mb-8">
                Join 120,000+ food lovers sharing recipes, tips, and culinary
                adventures every day. Your next favorite dish is just a click
                away.
              </p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <button
                  onClick={() => navigate("/register")}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-primary px-8 py-3 text-sm font-bold hover:bg-white/90 shadow-lg transition-all cursor-pointer hover:scale-105"
                >
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => navigate("/recipes")}
                  className="inline-flex items-center gap-2 rounded-full bg-white/20 text-white border border-white/30 px-8 py-3 text-sm font-semibold hover:bg-white/30 transition-all cursor-pointer"
                >
                  Browse Recipes
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
