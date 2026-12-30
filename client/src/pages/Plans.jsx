import { useEffect, useState } from 'react';
import { subscriptionService } from '../services/subscriptionService';
import { Check } from 'lucide-react';

const Plans = () => {
  const [plans, setPlans] = useState([]);
  useEffect(() => {
    subscriptionService.getPlans().then((res) => setPlans(res.data.data || []));
  }, []);

  return (
    <div className="min-h-screen px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-white mb-4">Choose Your Experience</h1>
          <p className="text-slate-400">Flexible plans for every kind of viewer.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 perspective">
          {plans.map((plan) => (
            <div key={plan._id} className="card p-6">
              <h2 className="text-xl font-bold text-white">{plan.displayName}</h2>
              <p className="text-slate-400 text-sm mt-2 min-h-10">{plan.description}</p>
              <div className="text-4xl font-black text-white my-6">${plan.price}<span className="text-sm text-slate-500 font-normal"> / mo</span></div>
              <ul className="space-y-3">
                {(plan.features || []).map((feature) => <li key={feature} className="flex gap-2 text-sm text-slate-300"><Check className="w-4 h-4 text-indigo-400 shrink-0" /> {feature}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Plans;
