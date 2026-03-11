import {
    Link,
    redirect,
    useNavigate,
    useParams,
    useSubmit,
    useNavigation,
} from 'react-router-dom';
import {useQuery, useMutation} from '@tanstack/react-query';

import Modal from '../UI/Modal.jsx';
import EventForm from './EventForm.jsx';
import {fetchEvent, updateEvent, queryClient} from '../../util/http.js';
import LoadingIndicator from '../UI/LoadingIndicator.jsx';
import ErrorBlock from '../UI/ErrorBlock.jsx';

export default function EditEvent() {
    const navigate = useNavigate();
    const { state } = useNavigation();
    const submit = useSubmit();
    const params = useParams();

    const {data, isError, error} = useQuery({
        queryKey: ['events', params.id],
        queryFn: ({signal}) => fetchEvent({signal, id: params.id}),
        staleTime: 10000
    });

    /*const {mutate} = useMutation({
        mutationFn: updateEvent,
        onMutate: async (data) => {
            //updated data from the form
            const newEvent = data.event;

            // Cancel any outgoing refetches (so they don't overwrite our optimistic update)
            await queryClient.cancelQueries({queryKey: ['events', params.id]});

            // Snapshot the previous value in case of error and need to rollback
            const previousEvent = queryClient.getQueryData(['events', params.id]);

            // Optimistically update the event in the cache
            queryClient.setQueryData(['events', params.id], newEvent);

            return {previousEvent};
        },
        onError: (error, data, context) => {
            queryClient.setQueryData(['events', params.id], context.previousEvent);
        },
        // Invalidate the event query to refetch the updated data after mutation
        // in case of error or success
        onSettled: () => {
            queryClient.invalidateQueries(['events', params.id]);
        }
    });*/

    function handleSubmit(formData) {
        //mutate({id: params.id, event: formData});
        //navigate('../');

        //this code trigger action function
        submit(formData, { method: 'PUT' });
    }

    function handleClose() {
        navigate('../');
    }

    let content;

    if (isError) {
        content = (
            <>
                <ErrorBlock
                    title="Failed to load event"
                    message={
                        error.info?.message ||
                        'Failed to load event. Please check your inputs and try again later.'
                    }
                />
                <div className="form-actions">
                    <Link to="../" className="button">
                        Okay
                    </Link>
                </div>
            </>
        );
    }

    if (data) {
        content = (
            <EventForm inputData={data} onSubmit={handleSubmit}>
                {state === 'submitting' ? (
                    <p>Sending data...</p>
                ) : (
                    <>
                        <Link to="../" className="button-text">
                            Cancel
                        </Link>
                        <button type="submit" className="button">
                            Update
                        </button>
                    </>
                )}
            </EventForm>
        );
    }

    return <Modal onClose={handleClose}>{content}</Modal>;
}

export function loader({ params }) {
    return queryClient.fetchQuery({
        queryKey: ['events', params.id],
        queryFn: ({ signal }) => fetchEvent({ signal, id: params.id }),
    });
}

//alternative approach to useMutation's mutate function, but from React Router
export async function action({ request, params }) {
    const formData = await request.formData();
    const updatedEventData = Object.fromEntries(formData);
    await updateEvent({ id: params.id, event: updatedEventData });
    await queryClient.invalidateQueries(['events']);
    return redirect('../');
}
