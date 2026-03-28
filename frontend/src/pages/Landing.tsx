import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Leaf, 
  Truck, 
  Package, 
  ArrowRight,
  ChevronRight,
  Activity,
  CheckCircle2,
  Users,
  ShieldCheck,
  ShoppingBag,
  Clock,
  Zap,
  LayoutDashboard
} from 'lucide-react';
import { useMarketStats } from '@/hooks';
import { useEffect, useState } from 'react';

function AnimatedCounter({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime: number;
    let frame: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [end, duration]);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function Landing() {
  const { data: stats } = useMarketStats();

  return (
    <div className="min-h-screen bg-surface">
      {/* Hero Section */}
      <section className="relative pt-32 pb-48 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(22,163,74,0.08),transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-2 bg-primary/10 border border-primary/20 rounded-full mb-12"
          >
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary font-black">Food Safety Protocol Certified (FSMA)</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-9xl font-display font-extrabold text-white mb-10 tracking-tight leading-none"
          >
            FOOD SUPPLY CHAIN <br />
            <span className="text-primary italic">OPTIMIZED</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl text-surface-400 mb-16 max-w-4xl mx-auto font-light leading-relaxed"
          >
            Connecting commercial kitchens and retailers to a global network of verified 
            distributors. Real-time inventory, cold chain tracking, and bulk sourcing.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8"
          >
            <Link to="/products" className="w-full sm:w-auto px-12 py-5 bg-primary text-white font-black rounded-xl hover:shadow-[0_0_30px_rgba(22,163,74,0.4)] transition-all flex items-center justify-center gap-3 text-lg uppercase tracking-widest">
              Explore Catalog
            </Link>
            <Link to="/rfq" className="w-full sm:w-auto px-12 py-5 bg-surface-100 text-white font-bold rounded-xl border border-surface-200 hover:bg-surface-200 transition-all text-lg uppercase tracking-widest">
              Custom Bulk Order
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-surface-50 border-y border-surface-200 py-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <p className="text-5xl font-display font-black text-white mb-2"><AnimatedCounter end={stats?.skus || 320000} suffix="+" /></p>
            <p className="text-[10px] uppercase tracking-widest text-surface-400 font-bold">Active SKUs</p>
          </div>
          <div>
            <p className="text-5xl font-display font-black text-white mb-2"><AnimatedCounter end={stats?.distributors || 1800} /></p>
            <p className="text-[10px] uppercase tracking-widest text-surface-400 font-bold">Distributors</p>
          </div>
          <div>
            <p className="text-5xl font-display font-black text-white mb-2"><AnimatedCounter end={stats?.accuracy || 99.2} suffix="%" /></p>
            <p className="text-[10px] uppercase tracking-widest text-surface-400 font-bold">Order Accuracy</p>
          </div>
          <div>
            <p className="text-5xl font-display font-black text-white mb-2"><AnimatedCounter end={stats?.dailyDeliveries || 12000} suffix="+" /></p>
            <p className="text-[10px] uppercase tracking-widest text-surface-400 font-bold">Daily Deliveries</p>
          </div>
        </div>
      </div>

      {/* Features */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { icon: Package, title: 'Product Catalog', desc: 'Browse 320K+ SKUs from produce to specialty specialty ingredients.', href: '/products' },
              { icon: Truck, title: 'Cold Chain', desc: 'IoT-monitored refrigerated transport for perishables and dairy.', href: '/products?cat=Dairy' },
              { icon: ShieldCheck, title: 'Compliance', desc: 'Automated certificate management (USDA, Organic, Non-GMO).', href: '/products' },
              { icon: Zap, title: 'Bulk Orders', desc: 'Leverage volume pricing with direct-to-manufacturer sourcing.', href: '/rfq' },
              { icon: Activity, title: 'Analytics', desc: 'Real-time spend analysis and inventory forecasting tools.', href: '/dashboard' },
              { icon: ShoppingBag, title: 'Custom Labels', desc: 'Sourcing partners for private label manufacturing and packaging.', href: '/rfq' },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <Link key={i} to={f.href} className="group p-10 bg-surface-50 border border-surface-200 rounded-2xl hover:border-primary/50 transition-all card-hover">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-primary transition-colors uppercase tracking-tight">{f.title}</h3>
                  <p className="text-surface-400 text-sm leading-relaxed mb-8">{f.desc}</p>
                  <ChevronRight className="w-6 h-6 text-primary group-hover:translate-x-2 transition-transform" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-32 bg-surface-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="mb-20 text-center">
            <h2 className="text-4xl font-display font-bold text-white mb-4 uppercase tracking-tighter">Market Categories</h2>
            <div className="h-1 w-20 bg-primary mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {['Produce', 'Proteins', 'Dairy', 'Dry Goods', 'Beverages', 'Specialty'].map((cat, i) => (
              <Link key={i} to={`/products?cat=${cat}`} className="p-8 bg-surface border border-surface-200 rounded-2xl flex flex-col items-center gap-4 hover:border-primary transition-all group">
                <span className="text-xs font-mono font-black text-surface-400 group-hover:text-primary uppercase tracking-widest">{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 bg-surface border-t border-surface-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-8xl font-display font-black text-white mb-10 leading-none">Scale Your <br /><span className="text-primary italic">Operations</span></h2>
          <p className="text-xl text-surface-400 mb-16 font-light">The operating system for the modern food & beverage enterprise.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/register" className="w-full sm:w-auto px-16 py-6 bg-primary text-white font-black rounded-xl hover:shadow-[0_0_50px_rgba(22,163,74,0.4)] transition-all text-xl uppercase tracking-[0.2em]">
              Join the Network
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
