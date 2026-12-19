import { ServicePage } from "@/components/ServicePage";
import { AppDemo } from "@/components/home/ServiceBento";

export default function MobileApps() {
  return (
    <ServicePage
      appPromo="software"
      path="/services/mobile-app-development"
      demo={<AppDemo />}
      formService="Mobile app (Android / iOS)"
      formHeading="Tell us about the app you have in mind"
      extra={{
        title: "Apps we build",
        intro: "Most business apps are one of these. Many start from a ready-made base, which cuts the time to launch.",
        rows: [
          { name: "Ordering & delivery", text: "Restaurants, sweet shops, grocery and retail - menu or catalogue, cart, UPI and card payments, order alerts." },
          { name: "Booking & appointments", text: "Clinics, salons, gyms and service businesses - slots, reminders, memberships and payments." },
          { name: "Catalogue & dealer ordering", text: "Jewellers, manufacturers and wholesalers - products, live rates, dealer prices and repeat orders." },
          { name: "Education", text: "Schools and coaching institutes - classes, tests, attendance, fees and notices for students and parents." },
          { name: "Transport & field teams", text: "Bus operators, transporters and service teams - seat booking, trips, tracking and job updates." },
          { name: "Startup MVPs", text: "The smallest version that proves your idea, on Android and iOS, ready for first users and investors." },
        ],
      }}
    />
  );
}
