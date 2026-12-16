import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Eye,
  Bell,
  Users,
  RefreshCw,
  Mail,
  Mic,
  Server,
  Smartphone,
  Clock,
  Trash2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const CONTACT_EMAIL = "islam360kidshelpcenter@gmail.com";

const summaryPoints = [
  "The app has no accounts and no sign-in. We do not ask for your child's name, email address, age or photo.",
  "If your child uses pronunciation practice, their voice recording is sent to Microsoft Azure to be checked. We do not keep it on our servers.",
  "Learning progress and prayer records stay on the device.",
  "The app shows no advertising, and we do not sell personal data.",
  "You can email us with any privacy question or deletion request.",
];

const informationRows = [
  {
    information: "Voice recordings",
    when: "Only when the record button is used in Qaida or AI Qari",
    why: "To check pronunciation",
    where: "Microsoft Azure AI Speech",
  },
  {
    information:
      "App activity, such as lessons and surahs opened, duas viewed, stories opened, game scores and time taken",
    when: "While the app is used",
    why: "To understand and improve the app",
    where: "Google Firebase Analytics",
  },
  {
    information: "City you choose for prayer times",
    when: "When you select a city",
    why: "To calculate prayer times and understand usage",
    where: "The device, and Google Firebase Analytics",
  },
  {
    information: "Device information, app identifiers and crash reports",
    when: "While the app is used",
    why: "To find and fix problems",
    where: "Google Firebase Analytics and Crashlytics",
  },
  {
    information:
      "Lesson progress, Salah Tracker records, Tasbeeh counts, game stars and settings",
    when: "While the app is used",
    why: "To save your child's progress",
    where: "The device only",
  },
];

const services = [
  {
    name: "Google Firebase",
    purpose: "for analytics and crash reports:",
    linkText: "Firebase privacy information",
    href: "https://firebase.google.com/support/privacy",
  },
  {
    name: "Microsoft Azure AI Speech",
    purpose: "for pronunciation checks:",
    linkText: "Microsoft privacy statement",
    href: "https://privacy.microsoft.com/privacystatement",
  },
  {
    name: "YouTube",
    purpose:
      "for story videos. YouTube may collect information when a video is played:",
    linkText: "Google privacy policy",
    href: "https://policies.google.com/privacy",
  },
];

const permissions = [
  {
    name: "Microphone",
    use: "pronunciation practice, only when the record button is tapped",
  },
  { name: "Notifications", use: "adhan and salah reminders" },
  {
    name: "Exact alarms (Android)",
    use: "playing the adhan at the correct time",
  },
  {
    name: "Internet",
    use: "lessons, audio, videos, analytics and pronunciation checks",
  },
];

const linkClass =
  "text-gold-bright underline underline-offset-4 hover:text-foreground transition-colors";

interface SectionProps {
  title: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  children: ReactNode;
}

const Section = ({ title, icon: Icon, iconBg, iconColor, children }: SectionProps) => (
  <section className="bg-card rounded-3xl p-6 md:p-8 border border-border/50">
    <div className="flex items-center gap-3 mb-4">
      <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
      <h2 className="font-display text-xl font-bold text-foreground">{title}</h2>
    </div>
    {children}
  </section>
);

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Header */}
            <div className="text-center mb-12">
              <span className="inline-block bg-primary/20 text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold mb-4">
                🔒 Privacy Policy
              </span>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Privacy Policy – <span className="text-gradient-gold">Islam360Kids</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Islam360Kids is an Islamic learning app for children, developed by ITM Private
                Limited, Karachi, Pakistan (“we”). This policy explains what information the app
                uses, why, who receives it, and how a parent or guardian can have it deleted.
              </p>
            </div>

            {/* Content */}
            <div className="space-y-8">
              {/* Summary for parents */}
              <Section
                title="Summary for parents"
                icon={Sparkles}
                iconBg="bg-gold-bright/20"
                iconColor="text-gold-bright"
              >
                <ul className="list-disc list-outside text-muted-foreground space-y-2 ml-6 leading-relaxed">
                  {summaryPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Section>

              {/* Information we handle */}
              <Section
                title="Information we handle"
                icon={Eye}
                iconBg="bg-accent/20"
                iconColor="text-accent"
              >
                {/* Desktop / tablet: table */}
                <div className="hidden md:block rounded-2xl border border-border/50 overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/40">
                        <TableHead>Information</TableHead>
                        <TableHead>When</TableHead>
                        <TableHead>Why</TableHead>
                        <TableHead>Where it goes</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {informationRows.map((row) => (
                        <TableRow key={row.information}>
                          <TableCell className="align-top text-foreground font-medium">
                            {row.information}
                          </TableCell>
                          <TableCell className="align-top text-muted-foreground">{row.when}</TableCell>
                          <TableCell className="align-top text-muted-foreground">{row.why}</TableCell>
                          <TableCell className="align-top text-muted-foreground">{row.where}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Mobile: stacked cards */}
                <div className="md:hidden space-y-4">
                  {informationRows.map((row) => (
                    <div
                      key={row.information}
                      className="rounded-2xl border border-border/50 p-4 space-y-2 text-sm"
                    >
                      <p className="font-semibold text-foreground">{row.information}</p>
                      <p className="text-muted-foreground">
                        <span className="font-medium text-foreground">When: </span>
                        {row.when}
                      </p>
                      <p className="text-muted-foreground">
                        <span className="font-medium text-foreground">Why: </span>
                        {row.why}
                      </p>
                      <p className="text-muted-foreground">
                        <span className="font-medium text-foreground">Where it goes: </span>
                        {row.where}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-muted-foreground leading-relaxed mt-4">
                  The app does not use GPS location, the camera, contacts or the photo library.
                </p>
              </Section>

              {/* Voice recordings */}
              <Section
                title="Voice recordings"
                icon={Mic}
                iconBg="bg-pink-soft/20"
                iconColor="text-pink-soft"
              >
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Recording starts only when the record button is tapped. The recording is sent over
                  the internet to Microsoft Azure AI Speech, which returns a pronunciation result. We
                  do not store recordings on our own servers.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Pronunciation practice is optional. You can refuse or withdraw microphone
                  permission in the device settings, and the rest of the app will still work.
                </p>
              </Section>

              {/* Services we use */}
              <Section
                title="Services we use"
                icon={Server}
                iconBg="bg-purple-vibrant/20"
                iconColor="text-purple-glow"
              >
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We share information only with the providers needed to run the app:
                </p>
                <ul className="list-disc list-outside text-muted-foreground space-y-2 ml-6 leading-relaxed">
                  {services.map((service) => (
                    <li key={service.name}>
                      <span className="font-semibold text-foreground">{service.name}</span>{" "}
                      {service.purpose}{" "}
                      <a
                        href={service.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {service.linkText}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Lessons, audio and story lists are downloaded from our own servers, which receive
                  the standard technical information needed to deliver them, such as an IP address.
                </p>
              </Section>

              {/* Device permissions */}
              <Section
                title="Device permissions"
                icon={Bell}
                iconBg="bg-blue-sky/20"
                iconColor="text-blue-sky"
              >
                <ul className="list-disc list-outside text-muted-foreground space-y-2 ml-6 leading-relaxed">
                  {permissions.map((permission) => (
                    <li key={permission.name}>
                      <span className="font-semibold text-foreground">{permission.name}:</span>{" "}
                      {permission.use}
                    </li>
                  ))}
                </ul>
              </Section>

              {/* Children's privacy */}
              <Section
                title="Children's privacy"
                icon={Users}
                iconBg="bg-accent/20"
                iconColor="text-accent"
              >
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Islam360Kids is made for children and should be set up by a parent or guardian.
                  Children should use pronunciation practice only with a parent's or guardian's
                  permission, because it sends their voice recording to Microsoft Azure.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  The app has no chat, public profiles or social features. If you believe a child
                  has given us personal information without your permission, contact us and we will
                  delete it.
                </p>
              </Section>

              {/* How long information is kept */}
              <Section
                title="How long information is kept"
                icon={Clock}
                iconBg="bg-gold-warm/20"
                iconColor="text-gold-warm"
              >
                <ul className="list-disc list-outside text-muted-foreground space-y-2 ml-6 leading-relaxed">
                  <li>
                    <span className="font-semibold text-foreground">Voice recordings</span> are not
                    stored on our servers.
                  </li>
                  <li>
                    <span className="font-semibold text-foreground">Information on the device</span>{" "}
                    stays there until you clear the app's data or uninstall the app.
                  </li>
                </ul>
              </Section>

              {/* Deleting information and your choices */}
              <Section
                title="Deleting information and your choices"
                icon={Trash2}
                iconBg="bg-pink-soft/20"
                iconColor="text-pink-soft"
              >
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To delete the information saved on the device, clear the app's data or uninstall
                  the app. To stop voice recordings, turn off microphone permission in the device
                  settings.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  For any other request, including deletion, email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                    {CONTACT_EMAIL}
                  </a>
                  . Because the app has no accounts, we may not be able to link analytics or crash
                  data to a particular child, but we will help as far as we can.
                </p>
              </Section>

              {/* Future features */}
              <Section
                title="Future features"
                icon={Smartphone}
                iconBg="bg-purple-vibrant/20"
                iconColor="text-purple-glow"
              >
                <p className="text-muted-foreground leading-relaxed">
                  A later version may add optional sign-in and leaderboards based on stars earned in
                  the app. These are not part of the current version. Before a feature collects or
                  shares new information, we will update this policy and ask for a parent's or
                  guardian's permission where required.
                </p>
              </Section>

              {/* Changes to this policy */}
              <Section
                title="Changes to this policy"
                icon={RefreshCw}
                iconBg="bg-blue-sky/20"
                iconColor="text-blue-sky"
              >
                <p className="text-muted-foreground leading-relaxed">
                  We will post any changes on this page.
                </p>
              </Section>

              {/* Contact us */}
              <Section
                title="Contact us"
                icon={Mail}
                iconBg="bg-gold-bright/20"
                iconColor="text-gold-bright"
              >
                <p className="text-foreground font-semibold mb-2">ITM Private Limited, Karachi, Pakistan</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-foreground font-semibold hover:underline underline-offset-4"
                >
                  📧 {CONTACT_EMAIL}
                </a>
              </Section>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
