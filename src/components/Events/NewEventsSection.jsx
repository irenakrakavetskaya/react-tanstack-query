import {useQuery} from '@tanstack/react-query';

import LoadingIndicator from '../UI/LoadingIndicator.jsx';
import ErrorBlock from '../UI/ErrorBlock.jsx';
import EventItem from './EventItem.jsx';
import {fetchEvents} from '../../util/http.js';

export default function NewEventsSection() {
    // useQuery hook will handle the loading and error states based on the promise
    // returned by fetchEvents.
    // The queryKey is used for caching and re-fetching logic.
    const {data, isPending, isError, error} = useQuery({
        queryKey: ['events', {max: 3}],
        queryFn: ({signal, queryKey}) => fetchEvents({signal, ...queryKey[1]}),
        staleTime: 5000, //wait for 5s before considering the data stale and refetching
    });

    let content;

    if (isPending) {
        content = <LoadingIndicator/>;
    }

    if (isError) {
        content = (
            <ErrorBlock
                title="An error occurred"
                message={error.info?.message || 'Failed to fetch events.'}
            />
        );
    }

    if (data) {
        content = (
            <ul className="events-list">
                {data.map((event) => (
                    <li key={event.id}>
                        <EventItem event={event}/>
                    </li>
                ))}
            </ul>
        );
    }

    return (
        <section className="content-section" id="new-events-section">
            <header>
                <h2>Recently added events</h2>
            </header>
            {content}
        </section>
    );
}
