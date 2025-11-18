export async function fetchCompanies() {
    const response = await fetch('/mock/companies.json');
    if (!response.ok) throw new Error('Failed to load companies');
    return response.json();
}