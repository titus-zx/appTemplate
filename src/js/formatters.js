/* js/formatters.js */

// Format date to dd-mm-yyyy
export function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
}

// Format currency to IDR
export function formatCurrency(amount) {
    return `Rp ${amount.toLocaleString('id-ID')}`;
}
