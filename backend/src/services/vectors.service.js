// Import the Pinecone library
import { Pinecone } from '@pinecone-database/pinecone';
import { PINECONE_API_KEY } from '../config/env.config.js';

const pc = new Pinecone({ apiKey: PINECONE_API_KEY });

const zenAiIndex = pc.index('zen-ai');

export const addVectors = async (id, metadata, vectors) => {
	try {
		await zenAiIndex.upsert([
			{
				id,
				metadata,
				values: vectors,
			},
		]);
		return true;
	} catch (error) {
		console.log(error);
		return false;
	}
};

export const addVectorsBatch = async vectors => {
	try {
		// Batch upsert: Accepting an array of vectors
		const upsertData = vectors.map(({ id, metadata, values }) => ({
			id,
			metadata,
			values,
		}));

		await zenAiIndex.upsert(upsertData); // Using the batch upsert
		return true;
	} catch (error) {
		console.error('Error in batch upsert:', error);
		return false;
	}
};

export const searchVectors = async (queryVector, limit = 5, metadataFilter) => {
	try {
		const response = await zenAiIndex.query({
			vector: queryVector,
			topK: limit,
			includeMetadata: true,
			filter: metadataFilter || undefined,
		});
		return response.matches;
	} catch (error) {
		console.error('Error querying Pinecone:', error);
		return [];
	}
};
