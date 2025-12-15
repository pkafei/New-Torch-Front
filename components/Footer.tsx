import React from 'react';
import { Flame, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-cabbage text-tasman py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
             <div className="bg-ivory text-cabbage p-1.5 rounded-md">
                <Flame size={20} strokeWidth={2.5} />
             </div>
             <span className="text-xl font-display font-bold text-ivory">TorchFront</span>
          </div>
          <p className="text-tasman/60 max-w-sm mb-6">
            Helping small service businesses scale through automation. Stop working <i>in</i> your business and start working <i>on</i> it.
          </p>
          {/* <div className="flex gap-4">
            <a href="#" className="text-tasman/60 hover:text-cucumber transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-tasman/60 hover:text-cucumber transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-tasman/60 hover:text-cucumber transition-colors"><Linkedin size={20} /></a>
          </div> */}
        </div>

        <div>
          <h4 className="font-bold text-ivory mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-tasman/60">
            <li><a href="#features" className="hover:text-cucumber">Features</a></li>
            <li><a href="#pricing" className="hover:text-cucumber">Pricing</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-ivory mb-4">Legal</h4>
          <ul className="space-y-2 text-sm text-tasman/60">
            <li><a href="#" className="hover:text-cucumber">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-cucumber">Terms of Service</a></li>
            <li><a href="#" className="hover:text-cucumber">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/5 text-center text-xs text-tasman/40">
        © {new Date().getFullYear()} TorchFront Agency. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;