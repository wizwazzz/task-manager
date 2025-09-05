import mongoose from 'mongoose';

export async function connectDB() {
  const mode = process.env.DB_MODE || 'local';
  const uri = mode === 'atlas' ? process.env.ATLAS_URI : process.env.LOCAL_URI;

  if (!uri) throw new Error(`No MongoDB URI found for mode: ${mode}`);

  mongoose.set('strictQuery', true);
  await mongoose.connect(uri);
  console.log(`MongoDB connected (${mode})`);
}