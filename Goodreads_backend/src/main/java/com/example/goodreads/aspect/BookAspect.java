package com.example.goodreads.aspect;

import java.util.Arrays;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.After;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import com.example.goodreads.entity.Book;

@Aspect
@Component
public class BookAspect {

    private static final Logger logger = LoggerFactory.getLogger(BookAspect.class);

    // Which method we watch: getBookById() in BookServiceImpl, any return type, any arguments
    @Pointcut("execution(* com.example.goodreads.serviceimpl.BookServiceImpl.getBookById(..))")
    public void getBookByIdMethod() {}

    // Runs just before getBookById()
    @Before("getBookByIdMethod()")
    public void beforeAdvice(JoinPoint joinPoint) {
        logger.info("@Before         -> {}() called with args {}",
                joinPoint.getSignature().getName(), Arrays.toString(joinPoint.getArgs()));
    }

    // Runs only when getBookById() returns a book
    @AfterReturning(pointcut = "getBookByIdMethod()", returning = "book")
    public void afterReturningAdvice(Book book) {
        logger.info("@AfterReturning -> returned book: '{}'", book.getName());
    }

    // Runs only when getBookById() throws an exception
    @AfterThrowing(pointcut = "getBookByIdMethod()", throwing = "ex")
    public void afterThrowingAdvice(Exception ex) {
        logger.info("@AfterThrowing  -> exception: {}", ex.getMessage());
    }

    // Runs after getBookById() in every case, like finally
    @After("getBookByIdMethod()")
    public void afterAdvice() {
        logger.info("@After          -> getBookById() finished (success or failure)");
    }

    // Wraps getBookById(): code before and after, proceed() runs the real method
    @Around("getBookByIdMethod()")
    public Object aroundAdvice(ProceedingJoinPoint joinPoint) throws Throwable {
        logger.info("@Around         -> before proceed()");
        Object result = joinPoint.proceed();
        logger.info("@Around         -> after proceed()");
        return result;
    }
}
