package com.assessment.service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;

import com.assessment.dto.AddressRequest;
import com.assessment.dto.UserUpdateRequest;
import com.assessment.exception.NotFoundException;
import com.assessment.model.Address;
import com.assessment.model.User;

@Service
public class UserService {

    private final List<User> users = new ArrayList<>();
    private final AtomicLong userIdSeq = new AtomicLong(0);
    private final AtomicLong addressIdSeq = new AtomicLong(0);

    @PostConstruct
    public void seed() {
        User alice = createUser("alice.johnson@example.com", "Alice", "Johnson");
        addAddressTo(alice, "123 Maple St", "Springfield", "IL", "62701");
        addAddressTo(alice, "456 Oak Ave", "Chicago", "IL", "60601");

        User bob = createUser("bob.smith@example.com", "Bob", "Smith");
        addAddressTo(bob, "789 Pine Rd", "Austin", "TX", "73301");

        User carol = createUser("carol.davis@example.com", "Carol", "Davis");
        addAddressTo(carol, "321 Birch Ln", "Seattle", "WA", "98101");
        addAddressTo(carol, "654 Cedar Blvd", "Portland", "OR", "97201");
        addAddressTo(carol, "987 Elm Ct", "Denver", "CO", "80202");

        User david = createUser("david.martinez@example.com", "David", "Martinez");
        addAddressTo(david, "111 Sunset Dr", "Los Angeles", "CA", "90001");
        addAddressTo(david, "222 Ocean Ave", "Miami", "FL", "33101");
    }

    public List<User> findAll() {
        return users;
    }

    public User findById(Long id) {
        return users.stream()
                .filter(u -> u.getId().equals(id))
                .findFirst()
                .orElseThrow(() -> new NotFoundException("User " + id + " not found"));
    }

    public User updateUser(Long id, UserUpdateRequest request) {
        User user = findById(id);
        user.setEmail(request.getEmail());
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        return user;
    }

    public Address addAddress(Long userId, AddressRequest request) {
        User user = findById(userId);
        Address address = new Address(
                addressIdSeq.incrementAndGet(),
                request.getStreet(),
                request.getCity(),
                request.getState(),
                request.getZipCode(),
                user.getId()
        );
        user.getAddresses().add(address);
        return address;
    }

    public Address updateAddress(Long addressId, AddressRequest request) {
        Address address = findAddressById(addressId);
        address.setStreet(request.getStreet());
        address.setCity(request.getCity());
        address.setState(request.getState());
        address.setZipCode(request.getZipCode());
        return address;
    }

    public void deleteAddress(Long addressId) {
        for (User user : users) {
            boolean removed = user.getAddresses().removeIf(a -> a.getId().equals(addressId));
            if (removed) {
                return;
            }
        }
        throw new NotFoundException("Address " + addressId + " not found");
    }

    private Address findAddressById(Long addressId) {
        return users.stream()
                .flatMap(u -> u.getAddresses().stream())
                .filter(a -> a.getId().equals(addressId))
                .findFirst()
                .orElseThrow(() -> new NotFoundException("Address " + addressId + " not found"));
    }

    private User createUser(String email, String firstName, String lastName) {
        User user = new User(userIdSeq.incrementAndGet(), email, firstName, lastName);
        users.add(user);
        return user;
    }

    private void addAddressTo(User user, String street, String city, String state, String zipCode) {
        Address address = new Address(
                addressIdSeq.incrementAndGet(), street, city, state, zipCode, user.getId());
        user.getAddresses().add(address);
    }
}
