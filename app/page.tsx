async function getData() {
  try {
    const res = await fetch('http://localhost:4000/api/ohlc-data', { cache: 'no-store' });

    if (!res.ok) {
      throw new Error('Failed to fetch data');
    }

    return res.json();
  } catch (error) {
    console.error('Error fetching data:', error);
    if (error instanceof Error && error.message.includes('ECONNREFUSED')) {
      return { error: 'Could not connect to the backend server. Please make sure it is running.' };
    }
    return { error: 'Failed to fetch data. See server logs for details.' };
  }
}

export default async function Home() {
  const data = await getData();

  return (
    <main>
      <h1>Data from Backend</h1>
      {data.error ? (
        <p style={{ color: 'red' }}>{data.error}</p>
      ) : (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      )}
    </main>
  );
}
