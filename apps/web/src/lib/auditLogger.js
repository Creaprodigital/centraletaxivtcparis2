import pb from '@/lib/pocketbaseClient';

export const logEdit = async (collectionName, recordId, fieldName, oldValue, newValue) => {
  try {
    if (!pb.authStore.isValid || pb.authStore.model?.role !== 'admin') return;

    await pb.collection('edit_history').create({
      collection_name: collectionName,
      record_id: recordId,
      field_name: fieldName,
      old_value: typeof oldValue === 'object' ? JSON.stringify(oldValue) : String(oldValue || ''),
      new_value: typeof newValue === 'object' ? JSON.stringify(newValue) : String(newValue || ''),
      edited_by: pb.authStore.model.email || pb.authStore.model.id,
    }, { $autoCancel: false });
  } catch (error) {
    console.error('Failed to log edit:', error);
  }
};