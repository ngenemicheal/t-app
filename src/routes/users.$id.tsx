import { createFileRoute, notFound } from '@tanstack/react-router'

export const Route = createFileRoute('/users/$id')({
  component: RouteComponent,
  notFoundComponent: () => <div className='text-2xl'>404: User Not Found</div>,
  errorComponent: ({ error }) => (
    <div className='text-2xl text-red-500'>Error: {error.message}</div>
  ),
  pendingComponent: () => <div className='text-2xl'>Loading user data...</div>,
  loader: async ({ params }) => {
    if (Number(params.id) > 10) {
      throw notFound();
    }

    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`);

    if (!res.ok) {
      throw new Error('Failed to fetch user data');
    }

    const user = await res.json();

    if (!user.id) {
      throw notFound();
    }

    return { user };
  }
})

function RouteComponent() {
  const data = Route.useLoaderData();
  const { user } = data;
  return (<>
    <div className='p-5'>
      <h1 className='text-3xl mb-4'>User Detail</h1>
      <h2>Name: {user.name}</h2>
      <h2>Email: {user.email}</h2>
    </div>
  </>)
}