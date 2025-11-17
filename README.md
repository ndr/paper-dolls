# Paper Dolls Wardrobe

An online wardrobe application where users can dress up a virtual paper doll with clothing items from different producers/brands. Built with NestJS and Next.js.

## Features

- **Interactive Paper Doll**: Drag and drop clothing items onto a virtual paper doll
- **Clothing Catalog**: Browse clothing items from various producers/brands
- **Filtering**: Filter items by category (tops, bottoms, dresses, shoes, etc.) and producer
- **Outfit Management**: Save and load complete outfits
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Backend (NestJS)
- NestJS framework
- TypeORM with SQLite database
- RESTful API endpoints
- Class validation and transformation

### Frontend (Next.js)
- Next.js 14 with App Router
- React with TypeScript
- TailwindCSS for styling
- React DnD for drag-and-drop functionality
- Axios for API calls

## Project Structure

```
paper-dolls/
├── backend/              # NestJS backend
│   ├── src/
│   │   ├── producers/    # Producer module
│   │   ├── clothing-items/  # Clothing items module
│   │   ├── outfits/      # Outfits module
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
├── frontend/             # Next.js frontend
│   ├── src/
│   │   ├── app/          # Next.js app directory
│   │   ├── components/   # React components
│   │   └── lib/          # API client and types
│   └── package.json
└── package.json          # Root package.json
```

## Installation

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd paper-dolls
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

## Running the Application

### Development Mode

You can run both backend and frontend simultaneously:

```bash
npm run dev
```

Or run them separately:

**Backend only** (runs on http://localhost:3001):
```bash
npm run dev:backend
```

**Frontend only** (runs on http://localhost:3000):
```bash
npm run dev:frontend
```

### Production Build

```bash
npm run build
```

## API Endpoints

### Producers
- `GET /producers` - Get all producers
- `GET /producers/:id` - Get producer by ID
- `POST /producers` - Create new producer
- `PATCH /producers/:id` - Update producer
- `DELETE /producers/:id` - Delete producer

### Clothing Items
- `GET /clothing-items` - Get all clothing items (supports category and producerId query params)
- `GET /clothing-items/:id` - Get clothing item by ID
- `POST /clothing-items` - Create new clothing item
- `PATCH /clothing-items/:id` - Update clothing item
- `DELETE /clothing-items/:id` - Delete clothing item

### Outfits
- `GET /outfits` - Get all saved outfits
- `GET /outfits/:id` - Get outfit by ID
- `POST /outfits` - Create new outfit
- `PATCH /outfits/:id` - Update outfit
- `DELETE /outfits/:id` - Delete outfit

## Database Schema

### Producer
- id (number)
- name (string)
- description (string, optional)
- logoUrl (string, optional)
- website (string, optional)
- createdAt (datetime)

### ClothingItem
- id (number)
- name (string)
- description (string, optional)
- category (enum: top, bottom, dress, outerwear, shoes, accessory, hat)
- imageUrl (string)
- color (string, optional)
- size (string, optional)
- price (decimal, optional)
- producer (relation to Producer)
- createdAt (datetime)

### Outfit
- id (number)
- name (string)
- description (string, optional)
- items (relation to OutfitItem[])
- createdAt (datetime)

### OutfitItem
- id (number)
- outfit (relation to Outfit)
- clothingItem (relation to ClothingItem)
- zIndex (number)

## Usage

1. **Browse Clothing Items**: Use the filters to browse items by category or producer
2. **Dress the Paper Doll**:
   - Drag items from the catalog to the paper doll area, OR
   - Click on items to add them
3. **Remove Items**: Click on items in the paper doll to remove them
4. **Save Outfits**: Enter a name and optional description, then click "Save Outfit"
5. **Load Outfits**: Click on a saved outfit to load it onto the paper doll
6. **Delete Outfits**: Click the trash icon on a saved outfit to delete it

## Adding Sample Data

You can add producers and clothing items through the API. Here's an example using curl:

```bash
# Create a producer
curl -X POST http://localhost:3001/producers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Fashion Brand",
    "description": "A trendy fashion brand",
    "logoUrl": "https://example.com/logo.png"
  }'

# Create a clothing item (replace producerId with actual ID)
curl -X POST http://localhost:3001/clothing-items \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Blue T-Shirt",
    "category": "top",
    "imageUrl": "https://example.com/blue-tshirt.png",
    "color": "blue",
    "size": "M",
    "price": 29.99,
    "producerId": 1
  }'
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT
