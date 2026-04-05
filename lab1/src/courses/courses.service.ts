import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course } from './entities/course.entity';
import * as crypto from 'crypto';

@Injectable()
export class CoursesService {
  private courses: Course[] = [];

  create(createCourseDto: CreateCourseDto) {
    const { name, grade } = createCourseDto;
    const course: Course = {
      id: crypto.randomUUID(),
      name,
      grade,
    };

    this.courses.push(course);

    return course;
  }

  findAll(): Course[] {
    return this.courses;
  }

  findOne(id: string): Course {
    const course = this.courses.find((c) => c.id === id);
    if (!course) {
      throw new NotFoundException(`No course found with id ${id}`);
    }
    return course;
  }

  update(id: string, updateCourseDto: UpdateCourseDto): Course {
    const course = this.findOne(id);
    Object.assign(course, updateCourseDto);
    return course;
  }

  remove(id: string) {
    this.findOne(id);
    this.courses = this.courses.filter((c) => c.id !== id);
  }
}
