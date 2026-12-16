import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import profilePic from '../assets/Anshul.png';
import IdentityCard from '../components/IdentityCard';
import ProfileSection from '../components/ProfileSection';
import { ABOUT_STORY } from '../data/portfolioData';
import { useRouteMeta } from '../lib/useRouteMeta';

const AboutPage = () => {
  useRouteMeta(
    'About',
    'Personal engineering journey, B.Tech Information Technology at Amity University Gwalior, and Arunya NGO experience.'
  );

  return (
    <div className="min-h-screen bg-void pt-24">
      <section className="border-b border-hairline py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[3/3.8] overflow-hidden border border-hairline bg-obsidian">
              <img
                src={profilePic}
                alt="Ansul"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-warm font-medium">
              About Me
            </p>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-text-primary leading-tight">
              Building software with clarity and curiosity.
            </h1>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>{ABOUT_STORY.intro}</p>
              <p>{ABOUT_STORY.interests}</p>
              <p>{ABOUT_STORY.experienceNote}</p>
              <p>{ABOUT_STORY.learning}</p>
              <p className="text-text-primary">{ABOUT_STORY.aspirations}</p>
            </div>

            <div className="pt-4 flex flex-wrap gap-5 text-sm">
              <Link to="/projects" className="inline-flex items-center gap-2 text-cool hover:underline">
                <span>Explore Projects</span>
                <ArrowRight size={15} />
              </Link>
              <Link to="/credentials" className="inline-flex items-center gap-2 text-warm hover:underline">
                <span>Certificates &amp; Résumé</span>
                <ArrowRight size={15} />
              </Link>
              <Link to="/recruiter" className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary">
                <span>Recruiter Quick View</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-obsidian py-16">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <IdentityCard />
        </div>
      </section>

      <ProfileSection />
    </div>
  );
};

export default AboutPage;
