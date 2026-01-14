# Blitz Current Date & Time

A Node.js utility to fetch the current date and time for any timezone using the Blitz API.

## Prerequisites

- **Node.js**: v18 or higher
- **Blitz API Key**: Get your key from [blitz-api.ai](https://blitz-api.ai)

## Installation

1. Clone this repository:
```bash
git clone <your-repo-url>
cd blitz-current-date
```

2. No dependencies to install (uses Node.js built-in `fetch`):
```bash
npm install
```

## Configuration

Set your API key using one of these methods:

### Method 1: Environment Variable (Recommended)
```powershell
$env:BLITZ_API_KEY="your_api_key_here"
node blitz-current-date.js --region "America/New_York"
```

### Method 2: Command-line Argument
```bash
node blitz-current-date.js --apiKey "your_api_key_here" --region "America/New_York"
```

### Method 3: .env File
Create a `.env` file in the root directory:
```
BLITZ_API_KEY=your_api_key_here
```

Then run:
```bash
node blitz-current-date.js --region "America/New_York"
```

## Usage

### Basic Usage (default: America/New_York)
```bash
node blitz-current-date.js
```

### Specify Region
```bash
node blitz-current-date.js --region "Asia/Karachi"
node blitz-current-date.js --region "Europe/London"
node blitz-current-date.js --region "Australia/Sydney"
```

### Output
```
Blitz Current Date & Time
utilities/current-date
────────────────────────────────────────────────────────────
API Key: xxxxxxxx…xxxxx
Region: America/New_York
────────────────────────────────────────────────────────────
[ OK ] fetched in 245ms
────────────────────────────────────────────────────────────
Datetime: 2026-01-14T12:30:45.123Z
Timestamp: 1736863845123
Timezone: America/New_York
Timezone name: Eastern Standard Time
────────────────────────────────────────────────────────────
```

## Supported Timezones

Common timezones:
- `America/New_York` - Eastern Time
- `America/Chicago` - Central Time
- `America/Denver` - Mountain Time
- `America/Los_Angeles` - Pacific Time
- `Europe/London` - GMT/BST
- `Europe/Paris` - CET/CEST
- `Asia/Tokyo` - JST
- `Asia/Shanghai` - CST
- `Asia/Karachi` - PKT
- `Australia/Sydney` - AEDT
- `UTC` - Coordinated Universal Time

For a complete list of supported timezones, refer to the [IANA Time Zone Database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).

## Error Handling

The script provides clear error messages for common issues:

- **Missing API Key**: Set `BLITZ_API_KEY` or pass `--apiKey`
- **Invalid Region**: Check the timezone name against IANA database
- **API Errors**: The script displays the error message from the API

## API Reference

**Endpoint**: `POST https://api.blitz-api.ai/v2/utilities/current-date`

**Headers**:
```
x-api-key: your_api_key
Content-Type: application/json
```

**Request Body**:
```json
{
  "region": "America/New_York"
}
```

**Response**:
```json
{
  "datetime": "2026-01-14T12:30:45.123Z",
  "timestamp": 1736863845123,
  "timezone": "America/New_York",
  "timezone_name": "Eastern Standard Time"
}
```

## Development

### Running Tests
```bash
npm test
```

### Debugging
```bash
node --inspect blitz-current-date.js --region "America/New_York"
```

## Troubleshooting

### "MISSING API KEY" Error
Make sure your API key is set:
```powershell
$env:BLITZ_API_KEY
```

### Request Timeout
Check your internet connection and ensure `api.blitz-api.ai` is accessible.

### Invalid Region Error
Verify the timezone name is correct. Use `UTC` if unsure.

## License

MIT License - See [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support

For issues or questions:
- Open an issue on GitHub
- Contact: [Blitz API Support](https://blitz-api.ai/support)

## Changelog

### v1.0.0 (2026-01-14)
- Initial release
- Support for timezone-based date/time fetching
- Color-coded console output
- Error handling with clear messages
