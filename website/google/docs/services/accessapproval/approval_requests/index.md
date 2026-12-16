--- 
title: approval_requests
hide_title: false
hide_table_of_contents: false
keywords:
  - approval_requests
  - accessapproval
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the approval_requests resource in the google accessapproval service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>approval_requests</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="approval_requests" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.accessapproval.approval_requests" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_approval_requests_get"
    values={[
        { label: 'folders_approval_requests_get', value: 'folders_approval_requests_get' },
        { label: 'organizations_approval_requests_get', value: 'organizations_approval_requests_get' },
        { label: 'projects_approval_requests_get', value: 'projects_approval_requests_get' },
        { label: 'folders_approval_requests_list', value: 'folders_approval_requests_list' },
        { label: 'organizations_approval_requests_list', value: 'organizations_approval_requests_list' },
        { label: 'projects_approval_requests_list', value: 'projects_approval_requests_list' }
    ]}
>
<TabItem value="folders_approval_requests_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the request. Format is "&#123;projects|folders|organizations&#125;/&#123;id&#125;/approvalRequests/&#123;approval_request&#125;".</td>
</tr>
<tr>
    <td><CopyableCode code="approve" /></td>
    <td><code>object</code></td>
    <td>Access was approved. (id: ApproveDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="dismiss" /></td>
    <td><code>object</code></td>
    <td>The request was dismissed. (id: DismissDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="requestTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which approval was requested.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedAugmentedInfo" /></td>
    <td><code>object</code></td>
    <td>This field contains the augmented information of the request. (id: AugmentedInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The requested access duration.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedExpiration" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The original requested expiration for the approval. Calculated by adding the requested_duration to the request_time.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedLocations" /></td>
    <td><code>object</code></td>
    <td>The locations for which approval is being requested. (id: AccessLocations)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedReason" /></td>
    <td><code>object</code></td>
    <td>The access reason for which approval is being requested. (id: AccessReason)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceName" /></td>
    <td><code>string</code></td>
    <td>The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceProperties" /></td>
    <td><code>object</code></td>
    <td>Properties related to the resource represented by requested_resource_name. (id: ResourceProperties)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_approval_requests_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the request. Format is "&#123;projects|folders|organizations&#125;/&#123;id&#125;/approvalRequests/&#123;approval_request&#125;".</td>
</tr>
<tr>
    <td><CopyableCode code="approve" /></td>
    <td><code>object</code></td>
    <td>Access was approved. (id: ApproveDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="dismiss" /></td>
    <td><code>object</code></td>
    <td>The request was dismissed. (id: DismissDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="requestTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which approval was requested.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedAugmentedInfo" /></td>
    <td><code>object</code></td>
    <td>This field contains the augmented information of the request. (id: AugmentedInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The requested access duration.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedExpiration" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The original requested expiration for the approval. Calculated by adding the requested_duration to the request_time.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedLocations" /></td>
    <td><code>object</code></td>
    <td>The locations for which approval is being requested. (id: AccessLocations)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedReason" /></td>
    <td><code>object</code></td>
    <td>The access reason for which approval is being requested. (id: AccessReason)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceName" /></td>
    <td><code>string</code></td>
    <td>The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceProperties" /></td>
    <td><code>object</code></td>
    <td>Properties related to the resource represented by requested_resource_name. (id: ResourceProperties)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_approval_requests_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the request. Format is "&#123;projects|folders|organizations&#125;/&#123;id&#125;/approvalRequests/&#123;approval_request&#125;".</td>
</tr>
<tr>
    <td><CopyableCode code="approve" /></td>
    <td><code>object</code></td>
    <td>Access was approved. (id: ApproveDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="dismiss" /></td>
    <td><code>object</code></td>
    <td>The request was dismissed. (id: DismissDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="requestTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which approval was requested.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedAugmentedInfo" /></td>
    <td><code>object</code></td>
    <td>This field contains the augmented information of the request. (id: AugmentedInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The requested access duration.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedExpiration" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The original requested expiration for the approval. Calculated by adding the requested_duration to the request_time.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedLocations" /></td>
    <td><code>object</code></td>
    <td>The locations for which approval is being requested. (id: AccessLocations)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedReason" /></td>
    <td><code>object</code></td>
    <td>The access reason for which approval is being requested. (id: AccessReason)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceName" /></td>
    <td><code>string</code></td>
    <td>The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceProperties" /></td>
    <td><code>object</code></td>
    <td>Properties related to the resource represented by requested_resource_name. (id: ResourceProperties)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_approval_requests_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the request. Format is "&#123;projects|folders|organizations&#125;/&#123;id&#125;/approvalRequests/&#123;approval_request&#125;".</td>
</tr>
<tr>
    <td><CopyableCode code="approve" /></td>
    <td><code>object</code></td>
    <td>Access was approved. (id: ApproveDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="dismiss" /></td>
    <td><code>object</code></td>
    <td>The request was dismissed. (id: DismissDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="requestTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which approval was requested.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedAugmentedInfo" /></td>
    <td><code>object</code></td>
    <td>This field contains the augmented information of the request. (id: AugmentedInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The requested access duration.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedExpiration" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The original requested expiration for the approval. Calculated by adding the requested_duration to the request_time.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedLocations" /></td>
    <td><code>object</code></td>
    <td>The locations for which approval is being requested. (id: AccessLocations)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedReason" /></td>
    <td><code>object</code></td>
    <td>The access reason for which approval is being requested. (id: AccessReason)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceName" /></td>
    <td><code>string</code></td>
    <td>The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceProperties" /></td>
    <td><code>object</code></td>
    <td>Properties related to the resource represented by requested_resource_name. (id: ResourceProperties)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_approval_requests_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the request. Format is "&#123;projects|folders|organizations&#125;/&#123;id&#125;/approvalRequests/&#123;approval_request&#125;".</td>
</tr>
<tr>
    <td><CopyableCode code="approve" /></td>
    <td><code>object</code></td>
    <td>Access was approved. (id: ApproveDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="dismiss" /></td>
    <td><code>object</code></td>
    <td>The request was dismissed. (id: DismissDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="requestTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which approval was requested.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedAugmentedInfo" /></td>
    <td><code>object</code></td>
    <td>This field contains the augmented information of the request. (id: AugmentedInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The requested access duration.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedExpiration" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The original requested expiration for the approval. Calculated by adding the requested_duration to the request_time.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedLocations" /></td>
    <td><code>object</code></td>
    <td>The locations for which approval is being requested. (id: AccessLocations)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedReason" /></td>
    <td><code>object</code></td>
    <td>The access reason for which approval is being requested. (id: AccessReason)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceName" /></td>
    <td><code>string</code></td>
    <td>The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceProperties" /></td>
    <td><code>object</code></td>
    <td>Properties related to the resource represented by requested_resource_name. (id: ResourceProperties)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_approval_requests_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the request. Format is "&#123;projects|folders|organizations&#125;/&#123;id&#125;/approvalRequests/&#123;approval_request&#125;".</td>
</tr>
<tr>
    <td><CopyableCode code="approve" /></td>
    <td><code>object</code></td>
    <td>Access was approved. (id: ApproveDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="dismiss" /></td>
    <td><code>object</code></td>
    <td>The request was dismissed. (id: DismissDecision)</td>
</tr>
<tr>
    <td><CopyableCode code="requestTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which approval was requested.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedAugmentedInfo" /></td>
    <td><code>object</code></td>
    <td>This field contains the augmented information of the request. (id: AugmentedInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The requested access duration.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedExpiration" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The original requested expiration for the approval. Calculated by adding the requested_duration to the request_time.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedLocations" /></td>
    <td><code>object</code></td>
    <td>The locations for which approval is being requested. (id: AccessLocations)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedReason" /></td>
    <td><code>object</code></td>
    <td>The access reason for which approval is being requested. (id: AccessReason)</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceName" /></td>
    <td><code>string</code></td>
    <td>The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedResourceProperties" /></td>
    <td><code>object</code></td>
    <td>Properties related to the resource represented by requested_resource_name. (id: ResourceProperties)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#folders_approval_requests_get"><CopyableCode code="folders_approval_requests_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-approval_requests_id"><code>approval_requests_id</code></a></td>
    <td></td>
    <td>Gets an approval request. Returns NOT_FOUND if the request does not exist.</td>
</tr>
<tr>
    <td><a href="#organizations_approval_requests_get"><CopyableCode code="organizations_approval_requests_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-approval_requests_id"><code>approval_requests_id</code></a></td>
    <td></td>
    <td>Gets an approval request. Returns NOT_FOUND if the request does not exist.</td>
</tr>
<tr>
    <td><a href="#projects_approval_requests_get"><CopyableCode code="projects_approval_requests_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-approval_requests_id"><code>approval_requests_id</code></a></td>
    <td></td>
    <td>Gets an approval request. Returns NOT_FOUND if the request does not exist.</td>
</tr>
<tr>
    <td><a href="#folders_approval_requests_list"><CopyableCode code="folders_approval_requests_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists approval requests associated with a project, folder, or organization. Approval requests can be filtered by state (pending, active, dismissed). The order is reverse chronological.</td>
</tr>
<tr>
    <td><a href="#organizations_approval_requests_list"><CopyableCode code="organizations_approval_requests_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists approval requests associated with a project, folder, or organization. Approval requests can be filtered by state (pending, active, dismissed). The order is reverse chronological.</td>
</tr>
<tr>
    <td><a href="#projects_approval_requests_list"><CopyableCode code="projects_approval_requests_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists approval requests associated with a project, folder, or organization. Approval requests can be filtered by state (pending, active, dismissed). The order is reverse chronological.</td>
</tr>
<tr>
    <td><a href="#folders_approval_requests_approve"><CopyableCode code="folders_approval_requests_approve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-foldersId"><code>foldersId</code></a>, <a href="#parameter-approvalRequestsId"><code>approvalRequestsId</code></a></td>
    <td></td>
    <td>Approves a request and returns the updated ApprovalRequest. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.</td>
</tr>
<tr>
    <td><a href="#folders_approval_requests_dismiss"><CopyableCode code="folders_approval_requests_dismiss" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-foldersId"><code>foldersId</code></a>, <a href="#parameter-approvalRequestsId"><code>approvalRequestsId</code></a></td>
    <td></td>
    <td>Dismisses a request. Returns the updated ApprovalRequest. NOTE: When a request is dismissed, it is considered ignored. Dismissing a request does not prevent access granted by other Access Approval requests. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.</td>
</tr>
<tr>
    <td><a href="#folders_approval_requests_invalidate"><CopyableCode code="folders_approval_requests_invalidate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-foldersId"><code>foldersId</code></a>, <a href="#parameter-approvalRequestsId"><code>approvalRequestsId</code></a></td>
    <td></td>
    <td>Invalidates an existing ApprovalRequest. Returns the updated ApprovalRequest. NOTE: This action revokes Google access based on this approval request. If the resource has other active approvals, access will remain granted. Returns FAILED_PRECONDITION if the request exists but is not in an approved state.</td>
</tr>
<tr>
    <td><a href="#organizations_approval_requests_approve"><CopyableCode code="organizations_approval_requests_approve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-approvalRequestsId"><code>approvalRequestsId</code></a></td>
    <td></td>
    <td>Approves a request and returns the updated ApprovalRequest. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.</td>
</tr>
<tr>
    <td><a href="#organizations_approval_requests_dismiss"><CopyableCode code="organizations_approval_requests_dismiss" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-approvalRequestsId"><code>approvalRequestsId</code></a></td>
    <td></td>
    <td>Dismisses a request. Returns the updated ApprovalRequest. NOTE: When a request is dismissed, it is considered ignored. Dismissing a request does not prevent access granted by other Access Approval requests. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.</td>
</tr>
<tr>
    <td><a href="#organizations_approval_requests_invalidate"><CopyableCode code="organizations_approval_requests_invalidate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-approvalRequestsId"><code>approvalRequestsId</code></a></td>
    <td></td>
    <td>Invalidates an existing ApprovalRequest. Returns the updated ApprovalRequest. NOTE: This action revokes Google access based on this approval request. If the resource has other active approvals, access will remain granted. Returns FAILED_PRECONDITION if the request exists but is not in an approved state.</td>
</tr>
<tr>
    <td><a href="#projects_approval_requests_approve"><CopyableCode code="projects_approval_requests_approve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-approvalRequestsId"><code>approvalRequestsId</code></a></td>
    <td></td>
    <td>Approves a request and returns the updated ApprovalRequest. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.</td>
</tr>
<tr>
    <td><a href="#projects_approval_requests_dismiss"><CopyableCode code="projects_approval_requests_dismiss" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-approvalRequestsId"><code>approvalRequestsId</code></a></td>
    <td></td>
    <td>Dismisses a request. Returns the updated ApprovalRequest. NOTE: When a request is dismissed, it is considered ignored. Dismissing a request does not prevent access granted by other Access Approval requests. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.</td>
</tr>
<tr>
    <td><a href="#projects_approval_requests_invalidate"><CopyableCode code="projects_approval_requests_invalidate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-approvalRequestsId"><code>approvalRequestsId</code></a></td>
    <td></td>
    <td>Invalidates an existing ApprovalRequest. Returns the updated ApprovalRequest. NOTE: This action revokes Google access based on this approval request. If the resource has other active approvals, access will remain granted. Returns FAILED_PRECONDITION if the request exists but is not in an approved state.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-approvalRequestsId">
    <td><CopyableCode code="approvalRequestsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-approval_requests_id">
    <td><CopyableCode code="approval_requests_id" /></td>
    <td><code>string</code></td>
    <td> (wire: approvalRequestsId)</td>
</tr>
<tr id="parameter-foldersId">
    <td><CopyableCode code="foldersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizationsId">
    <td><CopyableCode code="organizationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="folders_approval_requests_get"
    values={[
        { label: 'folders_approval_requests_get', value: 'folders_approval_requests_get' },
        { label: 'organizations_approval_requests_get', value: 'organizations_approval_requests_get' },
        { label: 'projects_approval_requests_get', value: 'projects_approval_requests_get' },
        { label: 'folders_approval_requests_list', value: 'folders_approval_requests_list' },
        { label: 'organizations_approval_requests_list', value: 'organizations_approval_requests_list' },
        { label: 'projects_approval_requests_list', value: 'projects_approval_requests_list' }
    ]}
>
<TabItem value="folders_approval_requests_get">

Gets an approval request. Returns NOT_FOUND if the request does not exist.

```sql
SELECT
name,
approve,
dismiss,
requestTime,
requestedAugmentedInfo,
requestedDuration,
requestedExpiration,
requestedLocations,
requestedReason,
requestedResourceName,
requestedResourceProperties
FROM google.accessapproval.approval_requests
WHERE folders_id = '{{ folders_id }}' -- required
AND approval_requests_id = '{{ approval_requests_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_approval_requests_get">

Gets an approval request. Returns NOT_FOUND if the request does not exist.

```sql
SELECT
name,
approve,
dismiss,
requestTime,
requestedAugmentedInfo,
requestedDuration,
requestedExpiration,
requestedLocations,
requestedReason,
requestedResourceName,
requestedResourceProperties
FROM google.accessapproval.approval_requests
WHERE organizations_id = '{{ organizations_id }}' -- required
AND approval_requests_id = '{{ approval_requests_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_approval_requests_get">

Gets an approval request. Returns NOT_FOUND if the request does not exist.

```sql
SELECT
name,
approve,
dismiss,
requestTime,
requestedAugmentedInfo,
requestedDuration,
requestedExpiration,
requestedLocations,
requestedReason,
requestedResourceName,
requestedResourceProperties
FROM google.accessapproval.approval_requests
WHERE projects_id = '{{ projects_id }}' -- required
AND approval_requests_id = '{{ approval_requests_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_approval_requests_list">

Lists approval requests associated with a project, folder, or organization. Approval requests can be filtered by state (pending, active, dismissed). The order is reverse chronological.

```sql
SELECT
name,
approve,
dismiss,
requestTime,
requestedAugmentedInfo,
requestedDuration,
requestedExpiration,
requestedLocations,
requestedReason,
requestedResourceName,
requestedResourceProperties
FROM google.accessapproval.approval_requests
WHERE folders_id = '{{ folders_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_approval_requests_list">

Lists approval requests associated with a project, folder, or organization. Approval requests can be filtered by state (pending, active, dismissed). The order is reverse chronological.

```sql
SELECT
name,
approve,
dismiss,
requestTime,
requestedAugmentedInfo,
requestedDuration,
requestedExpiration,
requestedLocations,
requestedReason,
requestedResourceName,
requestedResourceProperties
FROM google.accessapproval.approval_requests
WHERE organizations_id = '{{ organizations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_approval_requests_list">

Lists approval requests associated with a project, folder, or organization. Approval requests can be filtered by state (pending, active, dismissed). The order is reverse chronological.

```sql
SELECT
name,
approve,
dismiss,
requestTime,
requestedAugmentedInfo,
requestedDuration,
requestedExpiration,
requestedLocations,
requestedReason,
requestedResourceName,
requestedResourceProperties
FROM google.accessapproval.approval_requests
WHERE projects_id = '{{ projects_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="folders_approval_requests_approve"
    values={[
        { label: 'folders_approval_requests_approve', value: 'folders_approval_requests_approve' },
        { label: 'folders_approval_requests_dismiss', value: 'folders_approval_requests_dismiss' },
        { label: 'folders_approval_requests_invalidate', value: 'folders_approval_requests_invalidate' },
        { label: 'organizations_approval_requests_approve', value: 'organizations_approval_requests_approve' },
        { label: 'organizations_approval_requests_dismiss', value: 'organizations_approval_requests_dismiss' },
        { label: 'organizations_approval_requests_invalidate', value: 'organizations_approval_requests_invalidate' },
        { label: 'projects_approval_requests_approve', value: 'projects_approval_requests_approve' },
        { label: 'projects_approval_requests_dismiss', value: 'projects_approval_requests_dismiss' },
        { label: 'projects_approval_requests_invalidate', value: 'projects_approval_requests_invalidate' }
    ]}
>
<TabItem value="folders_approval_requests_approve">

Approves a request and returns the updated ApprovalRequest. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.

```sql
EXEC google.accessapproval.approval_requests.folders_approval_requests_approve 
@foldersId='{{ foldersId }}' --required, 
@approvalRequestsId='{{ approvalRequestsId }}' --required 
@@json=
'{
"expireTime": "{{ expireTime }}"
}'
;
```
</TabItem>
<TabItem value="folders_approval_requests_dismiss">

Dismisses a request. Returns the updated ApprovalRequest. NOTE: When a request is dismissed, it is considered ignored. Dismissing a request does not prevent access granted by other Access Approval requests. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.

```sql
EXEC google.accessapproval.approval_requests.folders_approval_requests_dismiss 
@foldersId='{{ foldersId }}' --required, 
@approvalRequestsId='{{ approvalRequestsId }}' --required
;
```
</TabItem>
<TabItem value="folders_approval_requests_invalidate">

Invalidates an existing ApprovalRequest. Returns the updated ApprovalRequest. NOTE: This action revokes Google access based on this approval request. If the resource has other active approvals, access will remain granted. Returns FAILED_PRECONDITION if the request exists but is not in an approved state.

```sql
EXEC google.accessapproval.approval_requests.folders_approval_requests_invalidate 
@foldersId='{{ foldersId }}' --required, 
@approvalRequestsId='{{ approvalRequestsId }}' --required
;
```
</TabItem>
<TabItem value="organizations_approval_requests_approve">

Approves a request and returns the updated ApprovalRequest. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.

```sql
EXEC google.accessapproval.approval_requests.organizations_approval_requests_approve 
@organizationsId='{{ organizationsId }}' --required, 
@approvalRequestsId='{{ approvalRequestsId }}' --required 
@@json=
'{
"expireTime": "{{ expireTime }}"
}'
;
```
</TabItem>
<TabItem value="organizations_approval_requests_dismiss">

Dismisses a request. Returns the updated ApprovalRequest. NOTE: When a request is dismissed, it is considered ignored. Dismissing a request does not prevent access granted by other Access Approval requests. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.

```sql
EXEC google.accessapproval.approval_requests.organizations_approval_requests_dismiss 
@organizationsId='{{ organizationsId }}' --required, 
@approvalRequestsId='{{ approvalRequestsId }}' --required
;
```
</TabItem>
<TabItem value="organizations_approval_requests_invalidate">

Invalidates an existing ApprovalRequest. Returns the updated ApprovalRequest. NOTE: This action revokes Google access based on this approval request. If the resource has other active approvals, access will remain granted. Returns FAILED_PRECONDITION if the request exists but is not in an approved state.

```sql
EXEC google.accessapproval.approval_requests.organizations_approval_requests_invalidate 
@organizationsId='{{ organizationsId }}' --required, 
@approvalRequestsId='{{ approvalRequestsId }}' --required
;
```
</TabItem>
<TabItem value="projects_approval_requests_approve">

Approves a request and returns the updated ApprovalRequest. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.

```sql
EXEC google.accessapproval.approval_requests.projects_approval_requests_approve 
@projectsId='{{ projectsId }}' --required, 
@approvalRequestsId='{{ approvalRequestsId }}' --required 
@@json=
'{
"expireTime": "{{ expireTime }}"
}'
;
```
</TabItem>
<TabItem value="projects_approval_requests_dismiss">

Dismisses a request. Returns the updated ApprovalRequest. NOTE: When a request is dismissed, it is considered ignored. Dismissing a request does not prevent access granted by other Access Approval requests. Returns NOT_FOUND if the request does not exist. Returns FAILED_PRECONDITION if the request exists but is not in a pending state.

```sql
EXEC google.accessapproval.approval_requests.projects_approval_requests_dismiss 
@projectsId='{{ projectsId }}' --required, 
@approvalRequestsId='{{ approvalRequestsId }}' --required
;
```
</TabItem>
<TabItem value="projects_approval_requests_invalidate">

Invalidates an existing ApprovalRequest. Returns the updated ApprovalRequest. NOTE: This action revokes Google access based on this approval request. If the resource has other active approvals, access will remain granted. Returns FAILED_PRECONDITION if the request exists but is not in an approved state.

```sql
EXEC google.accessapproval.approval_requests.projects_approval_requests_invalidate 
@projectsId='{{ projectsId }}' --required, 
@approvalRequestsId='{{ approvalRequestsId }}' --required
;
```
</TabItem>
</Tabs>
