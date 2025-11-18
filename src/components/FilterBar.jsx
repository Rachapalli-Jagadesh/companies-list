import { useCompanies } from "../contexts/CompaniesContext";

export default function FilterBar() {
    const { setFilters } = useCompanies();

    const handleChange = (e) => {
        setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 bg-white/70 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-gray-200 mb-8">

          
            <input
                type="text"
                name="search"
                placeholder="Search by name..."
                onChange={handleChange}
                className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-xl shadow-sm 
                   focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

           
            <div className="flex gap-4 w-full md:w-auto">
                <select
                    name="location"
                    onChange={handleChange}
                    className="px-4 py-2 border border-gray-300 rounded-xl shadow-sm bg-white
                     focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                >
                    <option value="">Location</option>
                    <option value="USA">USA</option>
                    <option value="India">India</option>
                    <option value="Germany">Germany</option>
                    <option value="UK">UK</option>
                </select>

                <select
                    name="industry"
                    onChange={handleChange}
                    className="px-4 py-2 border border-gray-300 rounded-xl shadow-sm bg-white
                     focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                >
                    <option value="">Industry</option>
                    <option value="Technology">Technology</option>
                    <option value="IT Services">IT Services</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="Finance">Finance</option>
                    <option value="Services">Services</option>
                    <option value="Infrastructure & Energy">Infrastructure & Energy</option>
                    <option value="Oil & Gas">Oil & Gas</option>
                    <option value="Automobile">Automobile</option>
                </select>
            </div>
        </div>
    );
}
