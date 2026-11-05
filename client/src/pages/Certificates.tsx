import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Award } from "lucide-react";
import { certificatesApi } from "@/lib/api";
import { displayIssueDate } from "@/lib/date-utils";
import { Button } from "@/components/ui/button";

interface Certificate {
  _id: string;
  name: string;
  organization?: string;
  issueDate?: string;
  date?: string;
  imageUrl?: string;
  documentUrl?: string;
  verifyUrl?: string;
}

function isValidExternalUrl(value?: string) {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export default function Certificates() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    certificatesApi.get()
      .then(setCertificates)
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 gradient-text inline-block">
          Certificates
        </h1>
        <p className="text-xl text-muted-foreground mb-12">
          Professional certifications and achievements.
        </p>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : loadError ? (
          <div className="glass-card rounded-xl p-8 text-center text-muted-foreground">
            Certificates could not be loaded. Please try again later.
          </div>
        ) : certificates.length === 0 ? (
          <div className="glass-card rounded-xl p-8 text-center text-muted-foreground">
            No certificates are available yet.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((certificate, index) => {
              const assetUrl = [
                certificate.documentUrl,
                certificate.verifyUrl,
                certificate.imageUrl,
              ].find(isValidExternalUrl);
              return (
                <motion.article
                  key={certificate._id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="glass-card rounded-xl overflow-hidden flex flex-col"
                >
                  {isValidExternalUrl(certificate.imageUrl) ? (
                    <a href={certificate.imageUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${certificate.name} image`}>
                      <img src={certificate.imageUrl} alt={certificate.name} className="w-full h-48 object-cover" loading="lazy" />
                    </a>
                  ) : (
                    <div className="h-48 flex items-center justify-center bg-primary/5">
                      <Award className="w-14 h-14 text-primary/50" />
                    </div>
                  )}
                  <div className="p-5 flex flex-col flex-1">
                    <h2 className="text-lg font-semibold">{certificate.name}</h2>
                    {certificate.organization && (
                      <p className="mt-2 text-sm text-muted-foreground">{certificate.organization}</p>
                    )}
                    {displayIssueDate(certificate.issueDate, certificate.date) && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        Issued {displayIssueDate(certificate.issueDate, certificate.date)}
                      </p>
                    )}
                    {assetUrl && (
                      <a href={assetUrl} target="_blank" rel="noopener noreferrer" className="mt-5">
                        <Button variant="outline" className="w-full border-primary/20 hover:bg-primary/10">
                          View Certificate <ExternalLink className="ml-2 w-4 h-4" />
                        </Button>
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
