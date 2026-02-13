package it.inps.activitypaypensfe.general.model;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.Test;

class PaginatedResponseTest {
    /**
     * Method under test: {@link PaginatedResponse#canEqual(Object)}
     */
    @Test
    void testCanEqual() {
        assertFalse((new PaginatedResponse<>()).canEqual("Other"));
    }

    /**
     * Method under test: {@link PaginatedResponse#canEqual(Object)}
     */
    @Test
    void testCanEqual2() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>();
        assertTrue(paginatedResponse.canEqual(new PaginatedResponse<>()));
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link PaginatedResponse#PaginatedResponse()}
     *   <li>{@link PaginatedResponse#setContent(List)}
     *   <li>{@link PaginatedResponse#setFirst(boolean)}
     *   <li>{@link PaginatedResponse#setLast(boolean)}
     *   <li>{@link PaginatedResponse#setNumberOfElements(int)}
     *   <li>{@link PaginatedResponse#setPage(int)}
     *   <li>{@link PaginatedResponse#setSize(int)}
     *   <li>{@link PaginatedResponse#setTotalElements(long)}
     *   <li>{@link PaginatedResponse#setTotalPages(int)}
     *   <li>{@link PaginatedResponse#toString()}
     *   <li>{@link PaginatedResponse#getContent()}
     *   <li>{@link PaginatedResponse#getNumberOfElements()}
     *   <li>{@link PaginatedResponse#getPage()}
     *   <li>{@link PaginatedResponse#getSize()}
     *   <li>{@link PaginatedResponse#getTotalElements()}
     *   <li>{@link PaginatedResponse#getTotalPages()}
     *   <li>{@link PaginatedResponse#isFirst()}
     *   <li>{@link PaginatedResponse#isLast()}
     * </ul>
     */
    @Test
    void testConstructor() {
        PaginatedResponse<Object> actualPaginatedResponse = new PaginatedResponse<>();
        ArrayList<Object> objectList = new ArrayList<>();
        actualPaginatedResponse.setContent(objectList);
        actualPaginatedResponse.setFirst(true);
        actualPaginatedResponse.setLast(true);
        actualPaginatedResponse.setNumberOfElements(10);
        actualPaginatedResponse.setPage(1);
        actualPaginatedResponse.setSize(3);
        actualPaginatedResponse.setTotalElements(1L);
        actualPaginatedResponse.setTotalPages(1);
        String actualToStringResult = actualPaginatedResponse.toString();
        assertSame(objectList, actualPaginatedResponse.getContent());
        assertEquals(10, actualPaginatedResponse.getNumberOfElements());
        assertEquals(1, actualPaginatedResponse.getPage());
        assertEquals(3, actualPaginatedResponse.getSize());
        assertEquals(1L, actualPaginatedResponse.getTotalElements());
        assertEquals(1, actualPaginatedResponse.getTotalPages());
        assertTrue(actualPaginatedResponse.isFirst());
        assertTrue(actualPaginatedResponse.isLast());
        assertEquals("PaginatedResponse(content=[], page=1, size=3, totalElements=1, totalPages=1, last=true, first=true,"
                + " numberOfElements=10)", actualToStringResult);
    }

    /**
     * Method under test: {@link PaginatedResponse#PaginatedResponse(List, int, int, long, int, boolean, boolean, int)}
     */
    @Test
    void testConstructor2() {
        PaginatedResponse<Object> actualPaginatedResponse = new PaginatedResponse<>(new ArrayList<>(), 1, 3, 1L, 1, true,
                true, 10);

        assertTrue(actualPaginatedResponse.getContent().isEmpty());
        assertTrue(actualPaginatedResponse.isLast());
        assertTrue(actualPaginatedResponse.isFirst());
        assertEquals(1, actualPaginatedResponse.getTotalPages());
        assertEquals(1L, actualPaginatedResponse.getTotalElements());
        assertEquals(3, actualPaginatedResponse.getSize());
        assertEquals(1, actualPaginatedResponse.getPage());
        assertEquals(10, actualPaginatedResponse.getNumberOfElements());
    }

    /**
     * Method under test: {@link PaginatedResponse#equals(Object)}
     */
    @Test
    void testEquals() {
        assertNotEquals(new PaginatedResponse<>(), null);
        assertNotEquals(new PaginatedResponse<>(), "Different type to PaginatedResponse");
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link PaginatedResponse#equals(Object)}
     *   <li>{@link PaginatedResponse#hashCode()}
     * </ul>
     */
    @Test
    void testEquals2() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>();
        assertEquals(paginatedResponse, paginatedResponse);
        int expectedHashCodeResult = paginatedResponse.hashCode();
        assertEquals(expectedHashCodeResult, paginatedResponse.hashCode());
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link PaginatedResponse#equals(Object)}
     *   <li>{@link PaginatedResponse#hashCode()}
     * </ul>
     */
    @Test
    void testEquals3() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>();
        PaginatedResponse<Object> paginatedResponse1 = new PaginatedResponse<>();
        assertEquals(paginatedResponse, paginatedResponse1);
        int expectedHashCodeResult = paginatedResponse.hashCode();
        assertEquals(expectedHashCodeResult, paginatedResponse1.hashCode());
    }

    /**
     * Method under test: {@link PaginatedResponse#equals(Object)}
     */
    @Test
    void testEquals4() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>(new ArrayList<>(), 1, 3, 1L, 1, true, true,
                10);
        assertNotEquals(paginatedResponse, new PaginatedResponse<>());
    }

    /**
     * Method under test: {@link PaginatedResponse#equals(Object)}
     */
    @Test
    void testEquals5() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>();
        paginatedResponse.setContent(new ArrayList<>());
        assertNotEquals(paginatedResponse, new PaginatedResponse<>());
    }

    /**
     * Method under test: {@link PaginatedResponse#equals(Object)}
     */
    @Test
    void testEquals6() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>();
        paginatedResponse.setSize(3);
        assertNotEquals(paginatedResponse, new PaginatedResponse<>());
    }

    /**
     * Method under test: {@link PaginatedResponse#equals(Object)}
     */
    @Test
    void testEquals7() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>();
        paginatedResponse.setTotalElements(1L);
        assertNotEquals(paginatedResponse, new PaginatedResponse<>());
    }

    /**
     * Method under test: {@link PaginatedResponse#equals(Object)}
     */
    @Test
    void testEquals8() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>();
        paginatedResponse.setTotalPages(1);
        assertNotEquals(paginatedResponse, new PaginatedResponse<>());
    }

    /**
     * Method under test: {@link PaginatedResponse#equals(Object)}
     */
    @Test
    void testEquals9() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>();
        paginatedResponse.setLast(true);
        assertNotEquals(paginatedResponse, new PaginatedResponse<>());
    }

    /**
     * Method under test: {@link PaginatedResponse#equals(Object)}
     */
    @Test
    void testEquals10() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>();
        paginatedResponse.setFirst(true);
        assertNotEquals(paginatedResponse, new PaginatedResponse<>());
    }

    /**
     * Method under test: {@link PaginatedResponse#equals(Object)}
     */
    @Test
    void testEquals11() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>();
        paginatedResponse.setNumberOfElements(10);
        assertNotEquals(paginatedResponse, new PaginatedResponse<>());
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link PaginatedResponse#equals(Object)}
     *   <li>{@link PaginatedResponse#hashCode()}
     * </ul>
     */
    @Test
    void testEquals12() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>(new ArrayList<>(), 1, 3, 1L, 1, true, true,
                10);
        PaginatedResponse<Object> paginatedResponse1 = new PaginatedResponse<>(new ArrayList<>(), 1, 3, 1L, 1, true, true,
                10);

        assertEquals(paginatedResponse, paginatedResponse1);
        int expectedHashCodeResult = paginatedResponse.hashCode();
        assertEquals(expectedHashCodeResult, paginatedResponse1.hashCode());
    }

    /**
     * Method under test: {@link PaginatedResponse#equals(Object)}
     */
    @Test
    void testEquals13() {
        PaginatedResponse<Object> paginatedResponse = new PaginatedResponse<>();

        PaginatedResponse<Object> paginatedResponse1 = new PaginatedResponse<>();
        paginatedResponse1.setContent(new ArrayList<>());
        assertNotEquals(paginatedResponse, paginatedResponse1);
    }
}

