import ContactForm from '../contact/ContactForm';
import Map from '../contact/Map';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h1>
          <p className="text-gray-600 mb-8">
            Have questions or feedback? We'd love to hear from you. Fill out the form below and our team will get back to you as soon as possible.
          </p>
          <ContactForm />
        </div>
        <div>
          <Map />
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Our Info</h2>
            <address className="not-italic">
              <p className="text-gray-600">123 Bag Street</p>
              <p className="text-gray-600">Fashion City, FC 10001</p>
              <p className="text-gray-600">Phone: (123) 456-7890</p>
              <p className="text-gray-600">Email: info@bagshop.com</p>
              <p className="text-gray-600 mt-4">Hours: Mon-Fri 9am-6pm</p>
            </address>
          </div>
        </div>
      </div>
    </div>
  );
}