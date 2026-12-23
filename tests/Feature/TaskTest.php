<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskTest extends TestCase
{
    use RefreshDatabase;

    public function test_task_lifecycle(): void
    {
        $id = $this->postJson('/api/tasks', ['title' => 'Review release'])
            ->assertCreated()->assertJsonPath('completed', false)->json('id');

        $this->getJson('/api/tasks')->assertOk()->assertJsonCount(1);
        $this->patchJson("/api/tasks/{$id}", ['completed' => true])
            ->assertOk()->assertJsonPath('completed', true);
        $this->deleteJson("/api/tasks/{$id}")->assertNoContent();
        $this->getJson('/api/tasks')->assertOk()->assertJsonCount(0);
    }

    public function test_validation_rejects_invalid_input(): void
    {
        $this->postJson('/api/tasks', ['title' => ''])->assertUnprocessable()->assertJsonValidationErrors('title');
        $id = $this->postJson('/api/tasks', ['title' => 'Example'])->assertCreated()->json('id');
        $this->patchJson("/api/tasks/{$id}", ['completed' => 'invalid'])
            ->assertUnprocessable()->assertJsonValidationErrors('completed');
    }
}
