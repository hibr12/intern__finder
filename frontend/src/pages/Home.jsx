import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  Search,
  UserPlus,
} from "lucide-react";
import InternshipCard from "../components/InternshipCard";
import api from "../services/api";

const steps = [
  {
    icon: UserPlus,
    title: "Create your account",
    description: "Join as a student or a host company and set up your profile.",
  },
  {
    icon: Search,
    title: "Find the right opportunity",
    description: "Explore internships by field and location, then review each role's details.",
  },
  {
    icon: FileText,
    title: "Apply and track progress",
    description: "Send your application directly and follow it from your profile.",
  },
];

const Home = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchInternships = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/internships", {
          params: { limit: 6, status: "Open" },
        });
        const listings = Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data)
            ? data
            : null;

        if (!listings) {
          throw new Error("The internship service returned an unexpected response.");
        }
        if (active) setInternships(listings);
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load internships. Please try again.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchInternships();
    return () => {
      active = false;
    };
  }, [retryCount]);

  return (
    <div className="bg-white text-zinc-900 dark:bg-zinc-950 dark:text-white">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-zinc-950 via-indigo-950 to-indigo-900 text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-7 px-4 py-10 sm:gap-10 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-8 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-indigo-100">
              <BriefcaseBusiness className="h-4 w-4" />
              Internship opportunities across Ethiopia
            </span>
            <h1 className="mt-6 max-w-3xl text-[clamp(2rem,8vw,3rem)] leading-tight font-black tracking-tight sm:text-5xl lg:text-6xl">
              Start your career with experience that matters.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-indigo-100 sm:text-lg">
              Discover internships, apply directly to host companies, and get practical career guidance with EthioInternAI.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <Link
                to="/internships"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-indigo-700 transition hover:bg-indigo-50"
              >
                Browse internships <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/how-it-works"
                className="rounded-xl border text-center border-white/25 px-5 py-3 font-bold text-white transition hover:bg-white/10"
              >
                How it works
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-200">
              Your next step
            </p>
            <h2 className="mt-3 text-2xl font-extrabold">One place to move forward</h2>
            <ul className="mt-6 space-y-4">
              {[
                "Explore openings that fit your interests",
                "Apply with your CV and cover letter",
                "Keep track of your submitted applications",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-indigo-50">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-300" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/register"
              className="mt-7 inline-flex items-center gap-2 font-bold text-white hover:text-indigo-200"
            >
              Create your free account <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-300">
              Take the first step
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Open internships
            </h2>
            <p className="mt-2 max-w-xl text-zinc-600 dark:text-zinc-400">
              Explore current opportunities and find a role that fits your goals.
            </p>
          </div>
          <Link
            to="/internships"
            className="inline-flex items-center gap-2 self-start font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-300 sm:self-auto"
          >
            View all internships <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800"
              >
                <div className="h-12 w-12 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
                <div className="mt-5 h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="mt-3 h-3 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="mt-8 h-9 rounded bg-zinc-100 dark:bg-zinc-800" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950/30">
            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
              className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm font-bold text-white hover:bg-red-800"
            >
              Try again
            </button>
          </div>
        ) : internships.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {internships.map((internship, index) => (
              <InternshipCard
                key={internship._id || internship.id || index}
                internship={internship}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <p className="font-semibold">No open internships are listed right now.</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Check back soon or browse all listings.
            </p>
            <Link
              to="/internships"
              className="mt-5 inline-flex items-center gap-2 font-bold text-indigo-600 dark:text-indigo-300"
            >
              Browse all listings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-300">
              Simple from start to finish
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              How it works
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              A clear path from creating your profile to applying for an opportunity.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                  Step 0{index + 1}
                </p>
                <h3 className="mt-2 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 px-5 py-3 text-sm font-bold text-zinc-800 transition hover:border-indigo-400 hover:text-indigo-700 dark:border-zinc-700 dark:text-zinc-100 dark:hover:text-indigo-300"
            >
              See the full guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-300">
            More than listings
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tools for every step of your journey
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
            <Search className="h-7 w-7 text-indigo-600 dark:text-indigo-300" />
            <h3 className="mt-4 text-lg font-bold">Find your fit</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Search internships by role, field, or location and review requirements before applying.
            </p>
          </article>
          <article className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
            <Bot className="h-7 w-7 text-indigo-600 dark:text-indigo-300" />
            <h3 className="mt-4 text-lg font-bold">Get career guidance</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Signed-in students can open the AI career assistant using the button at the bottom of the page.
            </p>
          </article>
          <article className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
            <CheckCircle2 className="h-7 w-7 text-indigo-600 dark:text-indigo-300" />
            <h3 className="mt-4 text-lg font-bold">Keep applications organized</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Submit your CV and cover letter through the listing, then check your profile for application updates.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-indigo-700 text-white dark:bg-indigo-950">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <BriefcaseBusiness className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
              Hiring interns?
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-indigo-100">
              Create a host-company account to publish internship openings and manage applications in one place.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-indigo-700 transition hover:bg-indigo-50"
            >
              Join as an employer <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/how-it-works"
              className="rounded-xl border text-center border-white/30 px-5 py-3 font-bold text-white transition hover:bg-white/10"
            >
              Learn more
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
