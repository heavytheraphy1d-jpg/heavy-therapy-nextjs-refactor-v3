export function safeError(error:unknown){ if(error instanceof Error) return {message:error.message}; return {message:'Unexpected server error'}; }
