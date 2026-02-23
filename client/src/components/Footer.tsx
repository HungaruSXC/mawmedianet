import { Twitter, Linkedin, Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/40 py-12 md:py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold font-display mb-4">
              MAW<span className="text-primary">.</span> Media Networks
            </h3>
            <p className="text-muted-foreground max-w-sm mb-6">
              Elevating brands through innovative media strategies, hybrid events, and digital storytelling.
              <br /><span className="text-xs mt-2 block opacity-70">Reg. AS0485848 - W</span>
            </p>
            
            <div className="space-y-3 mb-8 text-sm text-muted-foreground">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-primary shrink-0" />
                <span>No. 46, 1st Floor, Jln Tanjung Lumpur 7, Kampung Teluk Baharu, 26060 Kuantan, Pahang.</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-primary shrink-0" />
                <span>+601110777068</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-primary shrink-0" />
                <span>work@mawmedia.net</span>
              </div>
            </div>

            <div className="flex space-x-4">
              {[Twitter, Linkedin, Facebook, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary hover:bg-secondary hover:text-background transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>Media & Broadcasting</li>
              <li>Event Management</li>
              <li>Hybrid Campaigns</li>
              <li>Brand Strategy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>About Us</li>
              <li>Our Team</li>
              <li>Portfolio</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} MAW Media Networks. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
