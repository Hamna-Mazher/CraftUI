import Container from "@/components/ui/container";
import Badge from "@/components/ui/badge";
import Title from "@/components/ui/title";
import Text from "@/components/ui/text";

const companies = [
  "Vercel",
  "Figma",
  "GitHub",
  "Stripe",
  "Linear",
  "Notion",
];

export default function TrustedBy() {
  return (
    <section className="border-y border-zinc-800/50 py-16">

      <Container>

        <div className="text-center">

          <Badge>
            Trusted Worldwide
          </Badge>

          <Title className="mt-6 text-3xl sm:text-4xl lg:text-5xl">
            Loved by modern teams
          </Title>

          <Text className="mx-auto mt-4 max-w-2xl">
            CraftUI helps developers design and build interfaces faster with a
            modern visual workflow.
          </Text>

        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

          {companies.map((company) => (

            <div
              key={company}
              className="
                rounded-2xl
                border
                border-zinc-800
                bg-zinc-900/50
                py-5
                text-center
                font-semibold
                text-zinc-400
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-blue-500/40
                hover:text-white
              "
            >
              {company}
            </div>

          ))}

        </div>

      </Container>

    </section>
  );
}