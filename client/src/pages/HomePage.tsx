import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuthStore } from "../store/authStore";
import { ArrowRight, ListChecks, ShieldCheck, Zap } from "lucide-react";
import type { ReactNode } from "react";

interface FeatureCard {
    icon: ReactNode;
    title: string;
    desc: string;
}

const HomePage = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main>
        <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-100/50 blur-[120px]" />
            <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-blue-100/50 blur-[100px]" />
          </div>

          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-medium mb-6 animate-fade-in">
              <Zap size={14} fill="currentColor" />
              <span>The #1 Task Manager for Individuals</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
              Manage your daily tasks <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
                efficiently.
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
              Success is the sum of small efforts, repeated day in and day out. 
              Organize your life, focus on what matters, and achieve your goals faster.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {user ? (
                <button
                  onClick={() => navigate('/todos')}
                  className="group flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-200 transition-all active:scale-95"
                >
                  Manage Your Todos
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="group flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-slate-800 hover:shadow-xl transition-all active:scale-95"
                >
                  Get Started Now
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              )}
              
              <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all">
                View Demo
              </button>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<ListChecks className="text-indigo-600" />}
              title="Smart Organization"
              desc="Categorize and prioritize tasks."
            />
            <FeatureCard 
              icon={<ShieldCheck className="text-indigo-600" />}
              title="Cloud Sync"
              desc="Your todos are synced across all your devices instantly."
            />
            <FeatureCard 
              icon={<Zap className="text-indigo-600" />}
              title="Boost Productivity"
              desc="Track your progress with visual analytics and stay on top of your deadlines."
            />
          </div>
        </section>
      </main>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc } : FeatureCard) => (
  <div className="p-8 bg-white rounded-2xl border border-slate-100 hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-50/50 transition-all">
    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{desc}</p>
  </div>
);

export default HomePage;