import React from 'react';
import Card from '../../components/Card/Card';
import './HealthInfo.css';

const HealthInfo = () => {
  return (
    <div className="health-info-container">
      <div className="health-info-header">
        <h1>Public Health Information</h1>
        <p className="health-info-subtitle">General health information and privacy policy</p>
      </div>

      <Card className="info-card">
        <h2>General Health Information</h2>
        <div className="info-content">
          <section>
            <h3>Preventive Care</h3>
            <p>
              Preventive care is essential for maintaining good health and catching potential 
              health issues early. Regular checkups, screenings, and vaccinations can help 
              prevent serious health problems.
            </p>
            <ul>
              <li>Annual physical examinations</li>
              <li>Blood pressure and cholesterol screenings</li>
              <li>Cancer screenings (mammograms, colonoscopies, etc.)</li>
              <li>Vaccinations and immunizations</li>
              <li>Dental and eye examinations</li>
            </ul>
          </section>

          <section>
            <h3>Wellness Goals</h3>
            <p>
              Setting and tracking wellness goals can help you maintain a healthy lifestyle. 
              Common wellness goals include:
            </p>
            <ul>
              <li><strong>Physical Activity:</strong> Aim for at least 10,000 steps per day or 150 minutes of moderate exercise per week</li>
              <li><strong>Sleep:</strong> Adults should aim for 7-9 hours of quality sleep per night</li>
              <li><strong>Hydration:</strong> Drink at least 8 glasses of water daily</li>
              <li><strong>Nutrition:</strong> Eat a balanced diet with plenty of fruits and vegetables</li>
              <li><strong>Mental Health:</strong> Practice stress management and mindfulness</li>
            </ul>
          </section>

          <section>
            <h3>Health Tips</h3>
            <ul>
              <li>Wash your hands regularly to prevent the spread of germs</li>
              <li>Stay active throughout the day, even with simple activities like walking</li>
              <li>Eat a variety of nutrient-rich foods</li>
              <li>Get regular health checkups and screenings</li>
              <li>Manage stress through relaxation techniques</li>
              <li>Avoid smoking and limit alcohol consumption</li>
              <li>Stay connected with friends and family for emotional well-being</li>
            </ul>
          </section>

          <section>
            <h3>Emergency Information</h3>
            <p>
              In case of a medical emergency, call your local emergency number immediately. 
              Keep a list of your current medications, allergies, and emergency contacts 
              readily available.
            </p>
          </section>
        </div>
      </Card>

      <Card className="info-card">
        <h2>Privacy Policy</h2>
        <div className="info-content">
          <section>
            <h3>Data Collection and Use</h3>
            <p>
              We collect and use your health information to provide you with personalized 
              healthcare services, track your wellness goals, and facilitate communication 
              with your healthcare providers. Your data is used solely for healthcare purposes 
              and to improve our services.
            </p>
          </section>

          <section>
            <h3>Data Security</h3>
            <p>
              We implement industry-standard security measures to protect your personal and 
              health information. This includes:
            </p>
            <ul>
              <li>Encryption of data in transit and at rest</li>
              <li>Secure authentication using JWT tokens with expiration</li>
              <li>Regular security audits and updates</li>
              <li>Access logging for all data access activities</li>
              <li>Password hashing and secure storage</li>
            </ul>
          </section>

          <section>
            <h3>Data Sharing</h3>
            <p>
              Your health information is shared only with:
            </p>
            <ul>
              <li>Your assigned healthcare providers for treatment purposes</li>
              <li>Authorized personnel within our healthcare system</li>
              <li>As required by law or with your explicit consent</li>
            </ul>
            <p>
              We do not sell or share your data with third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h3>Your Rights</h3>
            <p>You have the right to:</p>
            <ul>
              <li>Access your health information</li>
              <li>Request corrections to your information</li>
              <li>Request deletion of your account and data</li>
              <li>Withdraw consent for data usage (subject to legal requirements)</li>
              <li>Receive a copy of your health records</li>
            </ul>
          </section>

          <section>
            <h3>Consent</h3>
            <p>
              By using this healthcare portal, you consent to the collection, use, and 
              sharing of your health information as described in this privacy policy. 
              You may withdraw your consent at any time by contacting our support team.
            </p>
          </section>

          <section>
            <h3>Contact Information</h3>
            <p>
              If you have questions or concerns about this privacy policy or how your 
              data is handled, please contact our privacy officer at privacy@healthcareportal.com 
              or call our support line at 1-800-HEALTH.
            </p>
          </section>

          <section>
            <h3>Policy Updates</h3>
            <p>
              This privacy policy may be updated from time to time. We will notify you of 
              any significant changes via email or through the portal. The last updated date 
              of this policy is {new Date().toLocaleDateString()}.
            </p>
          </section>
        </div>
      </Card>
    </div>
  );
};

export default HealthInfo;

