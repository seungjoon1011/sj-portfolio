import { Badge, Card } from "@radix-ui/themes";
import { FaLocationDot } from "react-icons/fa6";

const AboutSection = ({ profile }) => {
  return (
    <section id="about" className="py-20 px-4 bg-gray-50">
      <div className="bg-red-100 max-w-4xl mx-auto">
        <h2>About</h2>

        <Card>
          <div>
            <FaLocationDot />
            {profile.location}
          </div>

          <p>{profile.summary}</p>

          <div>
            <h3>관심 분야</h3>
            <div>
              {profile.interests.map((interest, index) => (
                <Badge key={index} variant="secondary">
                  {interest}
                </Badge>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default AboutSection;