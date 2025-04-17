class SecureUUIDGenerator {
    generate(): string {
        const randomBytes = new Uint8Array(16);
        crypto.getRandomValues(randomBytes);
        const hexString = Array.from(randomBytes)
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
        return `${hexString.substr(0, 8)}-${hexString.substr(8, 4)}-${hexString.substr(12, 4)}-${hexString.substr(16, 4)}-${hexString.substr(20)}`;
    }
}

export default SecureUUIDGenerator;